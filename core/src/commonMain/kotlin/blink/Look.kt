package blink

enum class Shape { DROP, BEAN, BLOCK, PEAK, BALL }

enum class Nose { BULB, SNOUT, DROOP, DOT, BEAK }

enum class Top { NONE, CAP, BEANIE, HEADSET, TUFT, HORNS, ANTENNA, BOW, EARS, MOP, SPIKES, BUN, PARTY, FLOWER }

enum class Teeth { PLAIN, MANY, GAP, BUCK, FANGS }

/** What a spy thinks will fool everybody. */
enum class Disguise { MOUSTACHE, GLASSES, BAG }

enum class Size { SMALL, MIDDLE, TALL }

/** Colors that go together: the skin, its darker side, and a family so that nobody wears a shirt of their own color. */
enum class Skin(val color: String, val shade: String, val family: Int) {
    ORANGE("#ff8a5c", "#ee6c3c", 0), TEAL("#5cc9b2", "#3dac95", 2), YELLOW("#ffc94d", "#eda821", 1), VIOLET("#8f86f2", "#7065dd", 3),
    PINK("#ff9ac6", "#ee74ab", 0), GREEN("#9bd45a", "#7cb93c", 2), CREAM("#f5e3c4", "#dcc39a", 5), BLUE("#62b9f5", "#3f9be0", 3),
    BROWN("#c98f6b", "#ae7350", 4), LILAC("#d9a5f0", "#bf85db", 3), GREY("#aab4cf", "#8b96b6", 4), LEMON("#e9e26a", "#cdc443", 1),
}

enum class Shirt(val color: String, val family: Int) {
    BLUE("#2f6df0", 3), RED("#f2405d", 0), GREEN("#17a673", 2), VIOLET("#7a45d6", 3), ORANGE("#f4801f", 0), BLACK("#38315c", 5),
    SKY("#2aa5e8", 3),
}

/** How somebody looks. Sizes are in pixels of a picture about 1280 wide. */
data class Look(
    val shape: Shape,
    val skin: Skin,
    val height: Double,
    /** Half as wide as the head, and as the foot. */
    val head: Double,
    val base: Double,
    val eye: Double,
    val gap: Double,
    val nose: Nose,
    val top: Top,
    val trim: String,
    val shirt: Shirt?,
    val number: Int,
    val teeth: Teeth,
    val glasses: Boolean,
    val disguise: Disguise? = null,
)

private val TRIMS = listOf("#2f6df0", "#f2405d", "#ffd23f", "#17a673", "#7a45d6", "#f4801f", "#fff5e0", "#ff8fc0")
private val HAIR = listOf("#8a4b2a", "#3a3159", "#e8a33a", "#d8482f", "#f7f0dc")

/** Everybody is a number: the same number always brings the same body. */
fun look(seed: Int, size: Size? = null, shirt: Shirt? = null): Look {
    val rng = Rng(seed)
    val shape = when (size) {
        Size.SMALL -> Shape.BALL
        Size.TALL -> Shape.BEAN
        Size.MIDDLE -> rng.pick(listOf(Shape.DROP, Shape.BLOCK, Shape.PEAK))
        null -> rng.pick(Shape.entries)
    }
    val height = when (shape) {
        Shape.BALL -> rng.between(138.0, 158.0)
        Shape.DROP -> rng.between(164.0, 200.0)
        Shape.PEAK -> rng.between(188.0, 214.0)
        Shape.BLOCK -> rng.between(176.0, 226.0)
        Shape.BEAN -> rng.between(248.0, 278.0)
    }
    val head = when (shape) {
        Shape.BEAN -> rng.between(52.0, 58.0)
        Shape.BALL -> rng.between(60.0, 67.0)
        Shape.BLOCK -> rng.between(60.0, 74.0)
        else -> rng.between(56.0, 63.0)
    }
    val team = shirt ?: rng.pick(Shirt.entries)
    val skin = rng.pick(Skin.entries.filter { it.family != team.family })
    val eye = head * rng.between(0.29, 0.45)
    val top = rng.pick(Top.entries)
    return Look(
        shape, skin, height, head,
        head * when (shape) { Shape.BEAN -> 0.95; Shape.PEAK -> 1.2; Shape.BALL -> 1.06; else -> 1.04 },
        eye,
        // The eyes may touch, but not hide each other.
        maxOf(eye / head * 1.02, rng.between(0.34, 0.46)),
        rng.pick(Nose.entries), top,
        rng.pick(if (top == Top.MOP || top == Top.BUN) HAIR else TRIMS),
        if (shirt != null || rng.unit() < 0.7) team else null,
        1 + rng.below(99),
        rng.pick(Teeth.entries),
        rng.unit() < 0.16,
    )
}

fun size(shape: Shape) = when (shape) {
    Shape.BALL -> Size.SMALL
    Shape.BEAN -> Size.TALL
    else -> Size.MIDDLE
}

private val HOW = listOf("Sleepy", "Sunny", "Wobbly", "Grumpy", "Tiny", "Loud", "Lucky", "Fuzzy", "Salty", "Speedy", "Shy", "Fancy", "Dizzy", "Cheeky", "Chilly", "Bouncy",
    "Jolly", "Rusty", "Sneaky", "Zesty", "Clumsy", "Mighty", "Nifty", "Rowdy", "Silky", "Spicy", "Swift", "Witty", "Dusty", "Frosty", "Gentle", "Peppy")
private val WHAT = listOf("Waffle", "Pickle", "Noodle", "Muffin", "Turnip", "Biscuit", "Pretzel", "Radish", "Dumpling", "Taco", "Mango", "Pancake", "Button", "Nugget", "Sprout", "Teapot",
    "Bagel", "Beetle", "Cactus", "Cookie", "Crumpet", "Donut", "Gherkin", "Kettle", "Lemon", "Onion", "Pebble", "Pudding", "Rocket", "Sardine", "Truffle", "Walnut")

/** What is on the shirt of somebody, wherever they stand. */
fun number(seed: Int) = 1 + seed % 99

/** With the number of the shirt, so that hardly ever two at a booth have the same. */
fun name(seed: Int): String {
    val rng = Rng(seed xor 0x2f1b)
    return rng.pick(HOW) + " " + rng.pick(WHAT) + " " + number(seed)
}
