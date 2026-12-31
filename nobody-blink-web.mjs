//region block: polyfills
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
if (typeof Math.hypot === 'undefined') {
  Math.hypot = function () {
    var y = 0;
    var length = arguments.length;
    for (var i = 0; i < length; i++) {
      if (arguments[i] === Infinity || arguments[i] === -Infinity) {
        return Infinity;
      }
      y += arguments[i] * arguments[i];
    }
    return Math.sqrt(y);
  };
}
if (typeof Math.sign === 'undefined') {
  Math.sign = function (x) {
    x = +x; // convert to a number
    if (x === 0 || isNaN(x)) {
      return Number(x);
    }
    return x > 0 ? 1 : -1;
  };
}
//endregion
//region block: imports
var imul_0 = Math.imul;
var isView = ArrayBuffer.isView;
var clz32 = Math.clz32;
var sign = Math.sign;
var hypot = Math.hypot;
//endregion
//region block: pre-declaration
initMetadataForInterface(CharSequence, 'CharSequence');
initMetadataForInterface(Comparable, 'Comparable');
initMetadataForClass(Number_0, 'Number');
initMetadataForClass(asIterable$$inlined$Iterable$1);
initMetadataForCompanion(Companion);
initMetadataForClass(Char, 'Char', VOID, VOID, [Comparable]);
initMetadataForInterface(Collection, 'Collection');
initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
initMetadataForInterface(Entry, 'Entry');
initMetadataForInterface(KtMap, 'Map');
initMetadataForInterface(MutableIterable, 'MutableIterable');
initMetadataForCompanion(Companion_0);
initMetadataForClass(Enum, 'Enum', VOID, VOID, [Comparable]);
initMetadataForCompanion(Companion_1);
initMetadataForClass(Long, 'Long', VOID, Number_0, [Comparable]);
initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
initMetadataForObject(DoubleCompanionObject, 'DoubleCompanionObject');
initMetadataForObject(Digit, 'Digit');
initMetadataForObject(Letter, 'Letter');
initMetadataForInterface(Comparator, 'Comparator');
initMetadataForObject(Unit, 'Unit');
initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [Collection, MutableIterable]);
initMetadataForClass(IteratorImpl, 'IteratorImpl');
initMetadataForClass(ListIteratorImpl, 'ListIteratorImpl', VOID, IteratorImpl);
initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [MutableIterable, Collection, KtList]);
initMetadataForInterface(RandomAccess, 'RandomAccess');
initMetadataForClass(SubList, 'SubList', VOID, AbstractMutableList, [RandomAccess]);
initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [KtMap]);
initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [MutableIterable, Collection, KtSet]);
initMetadataForCompanion(Companion_2);
initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [MutableIterable, Collection, KtList, RandomAccess]);
initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [KtMap]);
initMetadataForClass(HashMapKeys, 'HashMapKeys', VOID, AbstractMutableSet, [MutableIterable, Collection, KtSet]);
initMetadataForClass(HashMapValues, 'HashMapValues', VOID, AbstractMutableCollection, [Collection, MutableIterable]);
initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [MutableIterable, Collection, KtSet]);
initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
initMetadataForClass(HashMapKeysDefault$iterator$1);
initMetadataForClass(HashMapKeysDefault, 'HashMapKeysDefault', VOID, AbstractMutableSet);
initMetadataForClass(HashMapValuesDefault$iterator$1);
initMetadataForClass(HashMapValuesDefault, 'HashMapValuesDefault', VOID, AbstractMutableCollection);
initMetadataForClass(HashSet, 'HashSet', HashSet_init_$Create$, AbstractMutableSet, [MutableIterable, Collection, KtSet]);
initMetadataForCompanion(Companion_3);
initMetadataForClass(Itr, 'Itr');
initMetadataForClass(KeysItr, 'KeysItr', VOID, Itr);
initMetadataForClass(ValuesItr, 'ValuesItr', VOID, Itr);
initMetadataForClass(EntriesItr, 'EntriesItr', VOID, Itr);
initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
function containsAllEntries(m) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(m, Collection)) {
      tmp = m.j();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = m.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var entry = element;
      var tmp_0;
      if (!(entry == null) ? isInterface(entry, Entry) : false) {
        tmp_0 = this.h7(entry);
      } else {
        tmp_0 = false;
      }
      if (!tmp_0) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
}
initMetadataForInterface(InternalMap, 'InternalMap');
initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap_init_$Create$, VOID, [InternalMap]);
initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap_init_$Create$, HashMap, [KtMap]);
initMetadataForClass(LinkedHashSet, 'LinkedHashSet', LinkedHashSet_init_$Create$, HashSet, [MutableIterable, Collection, KtSet]);
initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
initMetadataForClass(UninitializedPropertyAccessException, 'UninitializedPropertyAccessException', UninitializedPropertyAccessException_init_$Create$, RuntimeException);
initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException_init_$Create$, RuntimeException);
initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
initMetadataForClass(KClassImpl, 'KClassImpl');
initMetadataForClass(PrimitiveKClassImpl, 'PrimitiveKClassImpl', VOID, KClassImpl);
initMetadataForObject(NothingKClassImpl, 'NothingKClassImpl', VOID, KClassImpl);
initMetadataForInterface(KProperty1, 'KProperty1');
initMetadataForClass(ConstrainedOnceSequence, 'ConstrainedOnceSequence');
initMetadataForClass(CharacterCodingException, 'CharacterCodingException', CharacterCodingException_init_$Create$, Exception);
initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_1, VOID, [CharSequence]);
initMetadataForCompanion(Companion_4);
initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [KtList]);
initMetadataForClass(SubList_0, 'SubList', VOID, AbstractList, [RandomAccess]);
initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
initMetadataForClass(ListIteratorImpl_0, 'ListIteratorImpl', VOID, IteratorImpl_0);
initMetadataForCompanion(Companion_5);
initMetadataForCompanion(Companion_6);
initMetadataForCompanion(Companion_7);
initMetadataForCompanion(Companion_8);
initMetadataForClass(ArrayDeque, 'ArrayDeque', ArrayDeque_init_$Create$, AbstractMutableList);
initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
initMetadataForObject(EmptyIterator, 'EmptyIterator');
initMetadataForClass(IndexedValue, 'IndexedValue');
initMetadataForClass(IndexingIterable, 'IndexingIterable');
initMetadataForClass(IndexingIterator, 'IndexingIterator');
initMetadataForInterface(MapWithDefault, 'MapWithDefault', VOID, VOID, [KtMap]);
initMetadataForObject(EmptyMap, 'EmptyMap', VOID, VOID, [KtMap]);
initMetadataForClass(IntIterator, 'IntIterator');
initMetadataForClass(ReversedListReadOnly$listIterator$1);
initMetadataForClass(ReversedListReadOnly, 'ReversedListReadOnly', VOID, AbstractList);
initMetadataForClass(GeneratorSequence$iterator$1);
initMetadataForClass(GeneratorSequence, 'GeneratorSequence');
initMetadataForObject(EmptySequence, 'EmptySequence');
initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(EnumEntriesList, 'EnumEntriesList', VOID, AbstractList, [KtList, RandomAccess]);
initMetadataForClass(Random, 'Random');
initMetadataForObject(Default, 'Default', VOID, Random);
initMetadataForCompanion(Companion_9);
initMetadataForClass(XorWowRandom, 'XorWowRandom', VOID, Random);
initMetadataForCompanion(Companion_10);
initMetadataForClass(IntProgression, 'IntProgression');
initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression);
initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
initMetadataForCompanion(Companion_11);
initMetadataForObject(State, 'State');
initMetadataForClass(LinesIterator, 'LinesIterator');
initMetadataForClass(DelimitedRangesSequence$iterator$1);
initMetadataForClass(DelimitedRangesSequence, 'DelimitedRangesSequence');
initMetadataForClass(lineSequence$$inlined$Sequence$1);
initMetadataForClass(UnsafeLazyImpl, 'UnsafeLazyImpl');
initMetadataForObject(UNINITIALIZED_VALUE, 'UNINITIALIZED_VALUE');
initMetadataForClass(Pair, 'Pair');
initMetadataForClass(Triple, 'Triple');
initMetadataForClass(BitWriter, 'BitWriter', BitWriter);
initMetadataForClass(BitReader, 'BitReader');
initMetadataForClass(Slot, 'Slot');
initMetadataForClass(Special, 'Special', VOID, Enum);
initMetadataForClass(Kind, 'Kind', VOID, Enum);
initMetadataForClass(Face, 'Face', Face);
initMetadataForClass(Dial, 'Dial', VOID, Enum);
initMetadataForClass(Habit, 'Habit', VOID, Enum);
initMetadataForClass(Call, 'Call', VOID, Enum);
initMetadataForClass(Noise, 'Noise', VOID, Enum);
initMetadataForClass(Manner, 'Manner');
initMetadataForClass(Top, 'Top', VOID, Enum);
initMetadataForClass(Look, 'Look');
initMetadataForClass(Shirt, 'Shirt', VOID, Enum);
initMetadataForClass(Skin, 'Skin', VOID, Enum);
initMetadataForClass(Shape, 'Shape', VOID, Enum);
initMetadataForClass(Disguise, 'Disguise', VOID, Enum);
initMetadataForClass(Nose, 'Nose', VOID, Enum);
initMetadataForClass(Teeth, 'Teeth', VOID, Enum);
initMetadataForClass(Size, 'Size', VOID, Enum);
initMetadataForClass(Level, 'Level', VOID, Enum);
initMetadataForCompanion(Companion_12);
initMetadataForClass(QrCode, 'QrCode');
initMetadataForClass(Rng, 'Rng');
initMetadataForClass(Print, 'Print');
initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForCompanion(Companion_13);
initMetadataForClass(sam$kotlin_Comparator$0_2, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(Round, 'Round');
initMetadataForClass(Wings, 'Wings');
initMetadataForCompanion(Companion_14);
initMetadataForClass(Scene, 'Scene');
initMetadataForClass(Someone, 'Someone');
initMetadataForClass(Touch, 'Touch', VOID, Enum);
initMetadataForClass(Pigeon, 'Pigeon');
initMetadataForObject(Bomber, 'Bomber');
initMetadataForClass(Flaw, 'Flaw', VOID, Enum);
initMetadataForClass(Group, 'Group');
initMetadataForClass(Shot, 'Shot');
initMetadataForClass(Guest, 'Guest');
initMetadataForClass(Tally, 'Tally', Tally);
initMetadataForObject(Text41, 'Text41');
initMetadataForClass(Twist, 'Twist', VOID, Enum);
initMetadataForClass(Landing, 'Landing');
initMetadataForClass(Album, 'Album');
initMetadataForClass(Entry_0, 'Entry');
initMetadataForCompanion(Companion_15);
initMetadataForClass(sam$kotlin_Comparator$0_3, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(Book, 'Book', Book);
initMetadataForClass(Spot, 'Spot');
initMetadataForClass(Phase, 'Phase', VOID, Enum);
initMetadataForClass(News, 'News', VOID, Enum);
initMetadataForCompanion(Companion_16);
initMetadataForClass(Game, 'Game');
initMetadataForClass(Input, 'Input');
initMetadataForCompanion(Companion_17);
initMetadataForClass(Pads, 'Pads', Pads);
initMetadataForClass(Aim, 'Aim');
initMetadataForClass(Word, 'Word');
initMetadataForClass(sam$kotlin_Comparator$0_4, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(Photo, 'Photo');
initMetadataForClass(sam$kotlin_Comparator$0_5, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(Label, 'Label');
initMetadataForClass(Held, 'Held');
initMetadataForClass(Move, 'Move');
initMetadataForClass(Rub, 'Rub');
initMetadataForClass(Lurk, 'Lurk');
initMetadataForClass(Pow, 'Pow');
initMetadataForClass(Word_0, 'Word');
initMetadataForClass(sam$kotlin_Comparator$0_6, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_7, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(Screen, 'Screen');
initMetadataForClass(Vowel, 'Vowel');
initMetadataForClass(Sound, 'Sound', Sound);
initMetadataForClass(Place, 'Place');
initMetadataForClass(Frame, 'Frame');
initMetadataForClass(sam$kotlin_Comparator$0_8, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(arrange$Plan, 'Plan');
initMetadataForObject(Store, 'Store');
//endregion
function CharSequence() {
}
function Comparable() {
}
function Number_0() {
}
function throwUninitializedPropertyAccessException(name) {
  throw UninitializedPropertyAccessException_init_$Create$_0('lateinit property ' + name + ' has not been initialized');
}
function indexOf(_this__u8e3s4, element) {
  if (element == null) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (_this__u8e3s4[index] == null) {
          return index;
        }
      }
       while (inductionVariable <= last);
  } else {
    var inductionVariable_0 = 0;
    var last_0 = _this__u8e3s4.length - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (equals(element, _this__u8e3s4[index_0])) {
          return index_0;
        }
      }
       while (inductionVariable_0 <= last_0);
  }
  return -1;
}
function get_lastIndex(_this__u8e3s4) {
  return _this__u8e3s4.length - 1 | 0;
}
function get_indices(_this__u8e3s4) {
  return new IntRange(0, get_lastIndex_0(_this__u8e3s4));
}
function get_lastIndex_0(_this__u8e3s4) {
  return _this__u8e3s4.length - 1 | 0;
}
function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  return joinTo(_this__u8e3s4, StringBuilder_init_$Create$_1(), separator, prefix, postfix, limit, truncated, transform).toString();
}
function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  buffer.e(prefix);
  var count = 0;
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  $l$loop: while (inductionVariable < last) {
    var element = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    count = count + 1 | 0;
    if (count > 1) {
      buffer.e(separator);
    }
    if (limit < 0 || count <= limit) {
      appendElement(buffer, element, transform);
    } else
      break $l$loop;
  }
  if (limit >= 0 && count > limit) {
    buffer.e(truncated);
  }
  buffer.e(postfix);
  return buffer;
}
function filterNotNull(_this__u8e3s4) {
  return filterNotNullTo(_this__u8e3s4, ArrayList_init_$Create$());
}
function toSet(_this__u8e3s4) {
  switch (_this__u8e3s4.length) {
    case 0:
      return emptySet();
    case 1:
      return setOf(_this__u8e3s4[0]);
    default:
      return toCollection(_this__u8e3s4, LinkedHashSet_init_$Create$_1(mapCapacity(_this__u8e3s4.length)));
  }
}
function filterNotNullTo(_this__u8e3s4, destination) {
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  while (inductionVariable < last) {
    var element = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    if (!(element == null)) {
      destination.f(element);
    }
  }
  return destination;
}
function toCollection(_this__u8e3s4, destination) {
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  while (inductionVariable < last) {
    var item = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    destination.f(item);
  }
  return destination;
}
function single(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.length) {
    case 0:
      throw NoSuchElementException_init_$Create$_0('Array is empty.');
    case 1:
      tmp = _this__u8e3s4[0];
      break;
    default:
      throw IllegalArgumentException_init_$Create$_0('Array has more than one element.');
  }
  return tmp;
}
function get_indices_0(_this__u8e3s4) {
  return new IntRange(0, get_lastIndex_1(_this__u8e3s4));
}
function get_lastIndex_1(_this__u8e3s4) {
  return _this__u8e3s4.length - 1 | 0;
}
function getOrNull(_this__u8e3s4, index) {
  return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
}
function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$_1(), separator, prefix, postfix, limit, truncated, transform).toString();
}
function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  buffer.e(prefix);
  var count = 0;
  var _iterator__ex2g4s = _this__u8e3s4.g();
  $l$loop: while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    count = count + 1 | 0;
    if (count > 1) {
      buffer.e(separator);
    }
    if (limit < 0 || count <= limit) {
      appendElement(buffer, element, transform);
    } else
      break $l$loop;
  }
  if (limit >= 0 && count > limit) {
    buffer.e(truncated);
  }
  buffer.e(postfix);
  return buffer;
}
function minus(_this__u8e3s4, element) {
  var result = ArrayList_init_$Create$_0(collectionSizeOrDefault(_this__u8e3s4, 10));
  var removed = false;
  // Inline function 'kotlin.collections.filterTo' call
  var _iterator__ex2g4s = _this__u8e3s4.g();
  while (_iterator__ex2g4s.h()) {
    var element_0 = _iterator__ex2g4s.i();
    var tmp;
    if (!removed && equals(element_0, element)) {
      removed = true;
      tmp = false;
    } else {
      tmp = true;
    }
    if (tmp) {
      result.f(element_0);
    }
  }
  return result;
}
function withIndex(_this__u8e3s4) {
  return new IndexingIterable(withIndex$lambda(_this__u8e3s4));
}
function first(_this__u8e3s4) {
  if (_this__u8e3s4.j())
    throw NoSuchElementException_init_$Create$_0('List is empty.');
  return _this__u8e3s4.k(0);
}
function distinct(_this__u8e3s4) {
  return toList(toMutableSet(_this__u8e3s4));
}
function take(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  if (n === 0)
    return emptyList();
  if (isInterface(_this__u8e3s4, Collection)) {
    if (n >= _this__u8e3s4.l())
      return toList(_this__u8e3s4);
    if (n === 1)
      return listOf(first_0(_this__u8e3s4));
  }
  var count = 0;
  var list = ArrayList_init_$Create$_0(n);
  var _iterator__ex2g4s = _this__u8e3s4.g();
  $l$loop: while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    list.f(item);
    count = count + 1 | 0;
    if (count === n)
      break $l$loop;
  }
  return optimizeReadOnlyList(list);
}
function toMutableSet(_this__u8e3s4) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = LinkedHashSet_init_$Create$_0(_this__u8e3s4);
  } else {
    tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$());
  }
  return tmp;
}
function plus(_this__u8e3s4, elements) {
  if (isInterface(elements, Collection)) {
    var result = ArrayList_init_$Create$_0(_this__u8e3s4.l() + elements.l() | 0);
    result.p(_this__u8e3s4);
    result.p(elements);
    return result;
  } else {
    var result_0 = ArrayList_init_$Create$_1(_this__u8e3s4);
    addAll(result_0, elements);
    return result_0;
  }
}
function drop(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  if (n === 0)
    return toList(_this__u8e3s4);
  var list;
  if (isInterface(_this__u8e3s4, Collection)) {
    var resultSize = _this__u8e3s4.l() - n | 0;
    if (resultSize <= 0)
      return emptyList();
    if (resultSize === 1)
      return listOf(last_0(_this__u8e3s4));
    list = ArrayList_init_$Create$_0(resultSize);
    if (isInterface(_this__u8e3s4, KtList)) {
      if (isInterface(_this__u8e3s4, RandomAccess)) {
        var inductionVariable = n;
        var last = _this__u8e3s4.l();
        if (inductionVariable < last)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            list.f(_this__u8e3s4.k(index));
          }
           while (inductionVariable < last);
      } else {
        // Inline function 'kotlin.collections.iterator' call
        var _iterator__ex2g4s = _this__u8e3s4.q(n);
        while (_iterator__ex2g4s.h()) {
          var item = _iterator__ex2g4s.i();
          list.f(item);
        }
      }
      return list;
    }
  } else {
    list = ArrayList_init_$Create$();
  }
  var count = 0;
  var _iterator__ex2g4s_0 = _this__u8e3s4.g();
  while (_iterator__ex2g4s_0.h()) {
    var item_0 = _iterator__ex2g4s_0.i();
    if (count >= n)
      list.f(item_0);
    else {
      count = count + 1 | 0;
    }
  }
  return optimizeReadOnlyList(list);
}
function lastOrNull(_this__u8e3s4) {
  return _this__u8e3s4.j() ? null : _this__u8e3s4.k(_this__u8e3s4.l() - 1 | 0);
}
function plus_0(_this__u8e3s4, element) {
  var result = ArrayList_init_$Create$_0(_this__u8e3s4.l() + 1 | 0);
  result.p(_this__u8e3s4);
  result.f(element);
  return result;
}
function dropLast(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return take(_this__u8e3s4, coerceAtLeast(_this__u8e3s4.l() - n | 0, 0));
}
function last(_this__u8e3s4) {
  if (_this__u8e3s4.j())
    throw NoSuchElementException_init_$Create$_0('List is empty.');
  return _this__u8e3s4.k(get_lastIndex_2(_this__u8e3s4));
}
function contains(_this__u8e3s4, element) {
  if (isInterface(_this__u8e3s4, Collection))
    return _this__u8e3s4.r(element);
  return indexOf_0(_this__u8e3s4, element) >= 0;
}
function getOrNull_0(_this__u8e3s4, index) {
  return (0 <= index ? index < _this__u8e3s4.l() : false) ? _this__u8e3s4.k(index) : null;
}
function toList(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    var tmp;
    switch (_this__u8e3s4.l()) {
      case 0:
        tmp = emptyList();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.k(0);
        } else {
          tmp_0 = _this__u8e3s4.g().i();
        }

        tmp = listOf(tmp_0);
        break;
      default:
        tmp = toMutableList(_this__u8e3s4);
        break;
    }
    return tmp;
  }
  return optimizeReadOnlyList(toMutableList_0(_this__u8e3s4));
}
function reversed(_this__u8e3s4) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = _this__u8e3s4.l() <= 1;
  } else {
    tmp = false;
  }
  if (tmp)
    return toList(_this__u8e3s4);
  var list = toMutableList_0(_this__u8e3s4);
  reverse(list);
  return list;
}
function takeLast(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  if (n === 0)
    return emptyList();
  var size = _this__u8e3s4.l();
  if (n >= size)
    return toList(_this__u8e3s4);
  if (n === 1)
    return listOf(last(_this__u8e3s4));
  var list = ArrayList_init_$Create$_0(n);
  if (isInterface(_this__u8e3s4, RandomAccess)) {
    var inductionVariable = size - n | 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        list.f(_this__u8e3s4.k(index));
      }
       while (inductionVariable < size);
  } else {
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = _this__u8e3s4.q(size - n | 0);
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      list.f(item);
    }
  }
  return list;
}
function firstOrNull(_this__u8e3s4) {
  return _this__u8e3s4.j() ? null : _this__u8e3s4.k(0);
}
function average(_this__u8e3s4) {
  var sum = 0.0;
  var count = 0;
  var _iterator__ex2g4s = _this__u8e3s4.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    sum = sum + element;
    count = count + 1 | 0;
    checkCountOverflow(count);
  }
  return count === 0 ? NaN : sum / count;
}
function first_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return first(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    return iterator.i();
  }
}
function toCollection_0(_this__u8e3s4, destination) {
  var _iterator__ex2g4s = _this__u8e3s4.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    destination.f(item);
  }
  return destination;
}
function last_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return last(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    var last_0 = iterator.i();
    while (iterator.h())
      last_0 = iterator.i();
    return last_0;
  }
}
function sortedWith(_this__u8e3s4, comparator) {
  if (isInterface(_this__u8e3s4, Collection)) {
    if (_this__u8e3s4.l() <= 1)
      return toList(_this__u8e3s4);
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp = copyToArray(_this__u8e3s4);
    // Inline function 'kotlin.apply' call
    var this_0 = isArray(tmp) ? tmp : THROW_CCE();
    sortWith(this_0, comparator);
    return asList(this_0);
  }
  // Inline function 'kotlin.apply' call
  var this_1 = toMutableList_0(_this__u8e3s4);
  sortWith_0(this_1, comparator);
  return this_1;
}
function indexOf_0(_this__u8e3s4, element) {
  if (isInterface(_this__u8e3s4, KtList))
    return _this__u8e3s4.s(element);
  var index = 0;
  var _iterator__ex2g4s = _this__u8e3s4.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    checkIndexOverflow(index);
    if (equals(element, item))
      return index;
    index = index + 1 | 0;
  }
  return -1;
}
function toMutableList(_this__u8e3s4) {
  return ArrayList_init_$Create$_1(_this__u8e3s4);
}
function toMutableList_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection))
    return toMutableList(_this__u8e3s4);
  return toCollection_0(_this__u8e3s4, ArrayList_init_$Create$());
}
function shuffle(_this__u8e3s4, random) {
  var inductionVariable = get_lastIndex_2(_this__u8e3s4);
  if (1 <= inductionVariable)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + -1 | 0;
      var j = random.t(i + 1 | 0);
      _this__u8e3s4.u(j, _this__u8e3s4.u(i, _this__u8e3s4.k(j)));
    }
     while (1 <= inductionVariable);
}
function single_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return single_1(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    var single = iterator.i();
    if (iterator.h())
      throw IllegalArgumentException_init_$Create$_0('Collection has more than one element.');
    return single;
  }
}
function single_1(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.l()) {
    case 0:
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    case 1:
      tmp = _this__u8e3s4.k(0);
      break;
    default:
      throw IllegalArgumentException_init_$Create$_0('List has more than one element.');
  }
  return tmp;
}
function toSet_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    var tmp;
    switch (_this__u8e3s4.l()) {
      case 0:
        tmp = emptySet();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.k(0);
        } else {
          tmp_0 = _this__u8e3s4.g().i();
        }

        tmp = setOf(tmp_0);
        break;
      default:
        tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$_1(mapCapacity(_this__u8e3s4.l())));
        break;
    }
    return tmp;
  }
  return optimizeReadOnlySet(toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$()));
}
function minus_0(_this__u8e3s4, elements) {
  var other = convertToListIfNotCollection(elements);
  if (other.j())
    return toList(_this__u8e3s4);
  // Inline function 'kotlin.collections.filterNot' call
  // Inline function 'kotlin.collections.filterNotTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = _this__u8e3s4.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (!other.r(element)) {
      destination.f(element);
    }
  }
  return destination;
}
function toByteArray(_this__u8e3s4) {
  var result = new Int8Array(_this__u8e3s4.l());
  var index = 0;
  var _iterator__ex2g4s = _this__u8e3s4.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    result[_unary__edvuaz] = element;
  }
  return result;
}
function count(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection))
    return _this__u8e3s4.l();
  var count = 0;
  var _iterator__ex2g4s = _this__u8e3s4.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    count = count + 1 | 0;
    checkCountOverflow(count);
  }
  return count;
}
function maxWith(_this__u8e3s4, comparator) {
  var iterator = _this__u8e3s4.g();
  if (!iterator.h())
    throw NoSuchElementException_init_$Create$();
  var max = iterator.i();
  while (iterator.h()) {
    var e = iterator.i();
    if (comparator.compare(max, e) < 0)
      max = e;
  }
  return max;
}
function withIndex$lambda($this_withIndex) {
  return function () {
    return $this_withIndex.g();
  };
}
function until(_this__u8e3s4, to) {
  if (to <= -2147483648)
    return Companion_getInstance_10().v_1;
  return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
}
function downTo(_this__u8e3s4, to) {
  return Companion_instance_11.w(_this__u8e3s4, to, -1);
}
function coerceAtMost(_this__u8e3s4, maximumValue) {
  return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
}
function coerceAtLeast(_this__u8e3s4, minimumValue) {
  return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
}
function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
  if (minimumValue > maximumValue)
    throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
  if (_this__u8e3s4 < minimumValue)
    return minimumValue;
  if (_this__u8e3s4 > maximumValue)
    return maximumValue;
  return _this__u8e3s4;
}
function coerceAtLeast_0(_this__u8e3s4, minimumValue) {
  return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
}
function coerceIn_0(_this__u8e3s4, minimumValue, maximumValue) {
  if (minimumValue > maximumValue)
    throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
  if (_this__u8e3s4 < minimumValue)
    return minimumValue;
  if (_this__u8e3s4 > maximumValue)
    return maximumValue;
  return _this__u8e3s4;
}
function coerceAtMost_0(_this__u8e3s4, maximumValue) {
  return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
}
function toList_0(_this__u8e3s4) {
  var it = _this__u8e3s4.g();
  if (!it.h())
    return emptyList();
  var element = it.i();
  if (!it.h())
    return listOf(element);
  var dst = ArrayList_init_$Create$();
  dst.f(element);
  while (it.h()) {
    dst.f(it.i());
  }
  return dst;
}
function asIterable(_this__u8e3s4) {
  // Inline function 'kotlin.collections.Iterable' call
  return new asIterable$$inlined$Iterable$1(_this__u8e3s4);
}
function asIterable$$inlined$Iterable$1($this_asIterable) {
  this.x_1 = $this_asIterable;
}
protoOf(asIterable$$inlined$Iterable$1).g = function () {
  return this.x_1.g();
};
function drop_0(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested character count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return substring_0(_this__u8e3s4, coerceAtMost(n, _this__u8e3s4.length));
}
function last_1(_this__u8e3s4) {
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(_this__u8e3s4) === 0)
    throw NoSuchElementException_init_$Create$_0('Char sequence is empty.');
  return charSequenceGet(_this__u8e3s4, get_lastIndex_3(_this__u8e3s4));
}
function dropLast_0(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested character count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return take_0(_this__u8e3s4, coerceAtLeast(_this__u8e3s4.length - n | 0, 0));
}
function chunked(_this__u8e3s4, size) {
  return windowed(_this__u8e3s4, size, size, true);
}
function take_0(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested character count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return substring(_this__u8e3s4, 0, coerceAtMost(n, _this__u8e3s4.length));
}
function windowed(_this__u8e3s4, size, step, partialWindows) {
  step = step === VOID ? 1 : step;
  partialWindows = partialWindows === VOID ? false : partialWindows;
  return windowed_0(_this__u8e3s4, size, step, partialWindows, windowed$lambda);
}
function reversed_0(_this__u8e3s4) {
  return StringBuilder_init_$Create$_0(_this__u8e3s4).z();
}
function windowed_0(_this__u8e3s4, size, step, partialWindows, transform) {
  step = step === VOID ? 1 : step;
  partialWindows = partialWindows === VOID ? false : partialWindows;
  checkWindowSizeStep(size, step);
  var thisSize = charSequenceLength(_this__u8e3s4);
  var resultCapacity = (thisSize / step | 0) + ((thisSize % step | 0) === 0 ? 0 : 1) | 0;
  var result = ArrayList_init_$Create$_0(resultCapacity);
  var index = 0;
  $l$loop: while (0 <= index ? index < thisSize : false) {
    var end = index + size | 0;
    var tmp;
    if (end < 0 || end > thisSize) {
      var tmp_0;
      if (partialWindows) {
        tmp_0 = thisSize;
      } else {
        break $l$loop;
      }
      tmp = tmp_0;
    } else {
      tmp = end;
    }
    var coercedEnd = tmp;
    result.f(transform(charSequenceSubSequence(_this__u8e3s4, index, coercedEnd)));
    index = index + step | 0;
  }
  return result;
}
function windowed$lambda(it) {
  return toString_1(it);
}
function _Char___init__impl__6a9atx(value) {
  return value;
}
function _get_value__a43j40($this) {
  return $this;
}
function _Char___init__impl__6a9atx_0(code) {
  // Inline function 'kotlin.UShort.toInt' call
  var tmp$ret$0 = _UShort___get_data__impl__g0245(code) & 65535;
  return _Char___init__impl__6a9atx(tmp$ret$0);
}
function Char__compareTo_impl_ypi4mb($this, other) {
  return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
}
function Char__compareTo_impl_ypi4mb_0($this, other) {
  return Char__compareTo_impl_ypi4mb($this.a1_1, other instanceof Char ? other.a1_1 : THROW_CCE());
}
function Char__minus_impl_a2frrh($this, other) {
  return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
}
function Char__toInt_impl_vasixd($this) {
  return _get_value__a43j40($this);
}
function toString($this) {
  // Inline function 'kotlin.js.unsafeCast' call
  return String.fromCharCode(_get_value__a43j40($this));
}
function Char__equals_impl_x6719k($this, other) {
  if (!(other instanceof Char))
    return false;
  return _get_value__a43j40($this) === _get_value__a43j40(other.a1_1);
}
function Char__hashCode_impl_otmys($this) {
  return _get_value__a43j40($this);
}
function Companion() {
  Companion_instance = this;
  this.b1_1 = _Char___init__impl__6a9atx(0);
  this.c1_1 = _Char___init__impl__6a9atx(65535);
  this.d1_1 = _Char___init__impl__6a9atx(55296);
  this.e1_1 = _Char___init__impl__6a9atx(56319);
  this.f1_1 = _Char___init__impl__6a9atx(56320);
  this.g1_1 = _Char___init__impl__6a9atx(57343);
  this.h1_1 = _Char___init__impl__6a9atx(55296);
  this.i1_1 = _Char___init__impl__6a9atx(57343);
  this.j1_1 = 2;
  this.k1_1 = 16;
}
var Companion_instance;
function Companion_getInstance() {
  if (Companion_instance == null)
    new Companion();
  return Companion_instance;
}
function Char(value) {
  Companion_getInstance();
  this.a1_1 = value;
}
protoOf(Char).l1 = function (other) {
  return Char__compareTo_impl_ypi4mb(this.a1_1, other);
};
protoOf(Char).d = function (other) {
  return Char__compareTo_impl_ypi4mb_0(this, other);
};
protoOf(Char).toString = function () {
  return toString(this.a1_1);
};
protoOf(Char).equals = function (other) {
  return Char__equals_impl_x6719k(this.a1_1, other);
};
protoOf(Char).hashCode = function () {
  return Char__hashCode_impl_otmys(this.a1_1);
};
function Collection() {
}
function KtSet() {
}
function KtList() {
}
function Entry() {
}
function KtMap() {
}
function MutableIterable() {
}
function Companion_0() {
}
var Companion_instance_0;
function Companion_getInstance_0() {
  return Companion_instance_0;
}
function Enum(name, ordinal) {
  this.u1_1 = name;
  this.v1_1 = ordinal;
}
protoOf(Enum).w1 = function (other) {
  return compareTo(this.v1_1, other.v1_1);
};
protoOf(Enum).d = function (other) {
  return this.w1(other instanceof Enum ? other : THROW_CCE());
};
protoOf(Enum).equals = function (other) {
  return this === other;
};
protoOf(Enum).hashCode = function () {
  return identityHashCode(this);
};
protoOf(Enum).toString = function () {
  return this.u1_1;
};
function toString_0(_this__u8e3s4) {
  var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
  return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
}
function Companion_1() {
  Companion_instance_1 = this;
  this.x1_1 = new Long(0, -2147483648);
  this.y1_1 = new Long(-1, 2147483647);
  this.z1_1 = 8;
  this.a2_1 = 64;
}
var Companion_instance_1;
function Companion_getInstance_1() {
  if (Companion_instance_1 == null)
    new Companion_1();
  return Companion_instance_1;
}
function Long(low, high) {
  Companion_getInstance_1();
  Number_0.call(this);
  this.b2_1 = low;
  this.c2_1 = high;
}
protoOf(Long).d2 = function (other) {
  return compare(this, other);
};
protoOf(Long).d = function (other) {
  return this.d2(other instanceof Long ? other : THROW_CCE());
};
protoOf(Long).toString = function () {
  return toStringImpl(this, 10);
};
protoOf(Long).equals = function (other) {
  var tmp;
  if (other instanceof Long) {
    tmp = equalsLong(this, other);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Long).hashCode = function () {
  return hashCode(this);
};
protoOf(Long).valueOf = function () {
  return toNumber(this);
};
function abs(_this__u8e3s4) {
  var tmp;
  // Inline function 'kotlin.js.internal.isNegative' call
  if (_this__u8e3s4 < 0) {
    // Inline function 'kotlin.js.internal.unaryMinus' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = -_this__u8e3s4;
  } else {
    tmp = _this__u8e3s4;
  }
  return tmp;
}
function FunctionAdapter() {
}
function booleanArray(size) {
  var tmp0 = 'BooleanArray';
  // Inline function 'withType' call
  var array = fillArrayVal(Array(size), false);
  array.$type$ = tmp0;
  // Inline function 'kotlin.js.unsafeCast' call
  return array;
}
function fillArrayVal(array, initValue) {
  var inductionVariable = 0;
  var last = array.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      array[i] = initValue;
    }
     while (!(i === last));
  return array;
}
function booleanArrayOf(arr) {
  var tmp0 = 'BooleanArray';
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'withType' call
  var array = arr.slice();
  array.$type$ = tmp0;
  // Inline function 'kotlin.js.unsafeCast' call
  return array;
}
function charArrayOf(arr) {
  var tmp0 = 'CharArray';
  // Inline function 'withType' call
  var array = new Uint16Array(arr);
  array.$type$ = tmp0;
  // Inline function 'kotlin.js.unsafeCast' call
  return array;
}
function get_buf() {
  _init_properties_bitUtils_kt__nfcg4k();
  return buf;
}
var buf;
function get_bufFloat64() {
  _init_properties_bitUtils_kt__nfcg4k();
  return bufFloat64;
}
var bufFloat64;
var bufFloat32;
function get_bufInt32() {
  _init_properties_bitUtils_kt__nfcg4k();
  return bufInt32;
}
var bufInt32;
function get_lowIndex() {
  _init_properties_bitUtils_kt__nfcg4k();
  return lowIndex;
}
var lowIndex;
function get_highIndex() {
  _init_properties_bitUtils_kt__nfcg4k();
  return highIndex;
}
var highIndex;
function doubleFromBits(value) {
  _init_properties_bitUtils_kt__nfcg4k();
  get_bufInt32()[get_lowIndex()] = value.b2_1;
  get_bufInt32()[get_highIndex()] = value.c2_1;
  return get_bufFloat64()[0];
}
function doubleToRawBits(value) {
  _init_properties_bitUtils_kt__nfcg4k();
  get_bufFloat64()[0] = value;
  return new Long(get_bufInt32()[get_lowIndex()], get_bufInt32()[get_highIndex()]);
}
function getNumberHashCode(obj) {
  _init_properties_bitUtils_kt__nfcg4k();
  // Inline function 'kotlin.js.jsBitwiseOr' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  if ((obj | 0) === obj) {
    return numberToInt(obj);
  }
  get_bufFloat64()[0] = obj;
  return imul_0(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
}
var properties_initialized_bitUtils_kt_i2bo3e;
function _init_properties_bitUtils_kt__nfcg4k() {
  if (!properties_initialized_bitUtils_kt_i2bo3e) {
    properties_initialized_bitUtils_kt_i2bo3e = true;
    buf = new ArrayBuffer(8);
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufFloat64 = new Float64Array(get_buf());
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufFloat32 = new Float32Array(get_buf());
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufInt32 = new Int32Array(get_buf());
    // Inline function 'kotlin.run' call
    get_bufFloat64()[0] = -1.0;
    lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
    highIndex = 1 - get_lowIndex() | 0;
  }
}
function get_ZERO() {
  _init_properties_boxedLong_kt__v24qrw();
  return ZERO;
}
var ZERO;
function get_ONE() {
  _init_properties_boxedLong_kt__v24qrw();
  return ONE;
}
var ONE;
function get_NEG_ONE() {
  _init_properties_boxedLong_kt__v24qrw();
  return NEG_ONE;
}
var NEG_ONE;
function get_MAX_VALUE() {
  _init_properties_boxedLong_kt__v24qrw();
  return MAX_VALUE;
}
var MAX_VALUE;
function get_MIN_VALUE() {
  _init_properties_boxedLong_kt__v24qrw();
  return MIN_VALUE;
}
var MIN_VALUE;
function get_TWO_PWR_24_() {
  _init_properties_boxedLong_kt__v24qrw();
  return TWO_PWR_24_;
}
var TWO_PWR_24_;
var longArrayClass;
function compare(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  if (equalsLong(_this__u8e3s4, other)) {
    return 0;
  }
  var thisNeg = isNegative(_this__u8e3s4);
  var otherNeg = isNegative(other);
  return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
}
function convertToInt(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.b2_1;
}
function toNumber(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.c2_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
}
function toStringImpl(_this__u8e3s4, radix) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isZero(_this__u8e3s4)) {
    return '0';
  }
  if (isNegative(_this__u8e3s4)) {
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      var radixLong = fromInt(radix);
      var div = divide(_this__u8e3s4, radixLong);
      var rem = convertToInt(subtract(multiply(div, radixLong), _this__u8e3s4));
      var tmp = toStringImpl(div, radix);
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      return tmp + rem.toString(radix);
    } else {
      return '-' + toStringImpl(negate(_this__u8e3s4), radix);
    }
  }
  var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
  var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
  var rem_0 = _this__u8e3s4;
  var result = '';
  while (true) {
    var remDiv = divide(rem_0, radixToPower);
    var intval = convertToInt(subtract(rem_0, multiply(remDiv, radixToPower)));
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var digits = intval.toString(radix);
    rem_0 = remDiv;
    if (isZero(rem_0)) {
      return digits + result;
    } else {
      while (digits.length < digitsPerTime) {
        digits = '0' + digits;
      }
      result = digits + result;
    }
  }
}
function equalsLong(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.c2_1 === other.c2_1 && _this__u8e3s4.b2_1 === other.b2_1;
}
function hashCode(l) {
  _init_properties_boxedLong_kt__v24qrw();
  return l.b2_1 ^ l.c2_1;
}
function fromInt(value) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(value, value < 0 ? -1 : 0);
}
function isNegative(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.c2_1 < 0;
}
function subtract(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return add(_this__u8e3s4, negate(other));
}
function getLowBitsUnsigned(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.b2_1 >= 0 ? _this__u8e3s4.b2_1 : 4.294967296E9 + _this__u8e3s4.b2_1;
}
function isZero(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.c2_1 === 0 && _this__u8e3s4.b2_1 === 0;
}
function multiply(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isZero(_this__u8e3s4)) {
    return get_ZERO();
  } else if (isZero(other)) {
    return get_ZERO();
  }
  if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
    return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
  } else if (equalsLong(other, get_MIN_VALUE())) {
    return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
  }
  if (isNegative(_this__u8e3s4)) {
    var tmp;
    if (isNegative(other)) {
      tmp = multiply(negate(_this__u8e3s4), negate(other));
    } else {
      tmp = negate(multiply(negate(_this__u8e3s4), other));
    }
    return tmp;
  } else if (isNegative(other)) {
    return negate(multiply(_this__u8e3s4, negate(other)));
  }
  if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
    return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
  }
  var a48 = _this__u8e3s4.c2_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.c2_1 & 65535;
  var a16 = _this__u8e3s4.b2_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.b2_1 & 65535;
  var b48 = other.c2_1 >>> 16 | 0;
  var b32 = other.c2_1 & 65535;
  var b16 = other.b2_1 >>> 16 | 0;
  var b00 = other.b2_1 & 65535;
  var c48 = 0;
  var c32 = 0;
  var c16 = 0;
  var c00 = 0;
  c00 = c00 + imul_0(a00, b00) | 0;
  c16 = c16 + (c00 >>> 16 | 0) | 0;
  c00 = c00 & 65535;
  c16 = c16 + imul_0(a16, b00) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c16 = c16 + imul_0(a00, b16) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c32 = c32 + imul_0(a32, b00) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c32 = c32 + imul_0(a16, b16) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c32 = c32 + imul_0(a00, b32) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c48 = c48 + (((imul_0(a48, b00) + imul_0(a32, b16) | 0) + imul_0(a16, b32) | 0) + imul_0(a00, b48) | 0) | 0;
  c48 = c48 & 65535;
  return new Long(c16 << 16 | c00, c48 << 16 | c32);
}
function negate(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return add(invert(_this__u8e3s4), new Long(1, 0));
}
function fromNumber(value) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isNaN_0(value)) {
    return get_ZERO();
  } else if (value <= -9.223372036854776E18) {
    return get_MIN_VALUE();
  } else if (value + 1 >= 9.223372036854776E18) {
    return get_MAX_VALUE();
  } else if (value < 0) {
    return negate(fromNumber(-value));
  } else {
    var twoPwr32 = 4.294967296E9;
    // Inline function 'kotlin.js.jsBitwiseOr' call
    var tmp = value % twoPwr32 | 0;
    // Inline function 'kotlin.js.jsBitwiseOr' call
    var tmp$ret$1 = value / twoPwr32 | 0;
    return new Long(tmp, tmp$ret$1);
  }
}
function add(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  var a48 = _this__u8e3s4.c2_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.c2_1 & 65535;
  var a16 = _this__u8e3s4.b2_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.b2_1 & 65535;
  var b48 = other.c2_1 >>> 16 | 0;
  var b32 = other.c2_1 & 65535;
  var b16 = other.b2_1 >>> 16 | 0;
  var b00 = other.b2_1 & 65535;
  var c48 = 0;
  var c32 = 0;
  var c16 = 0;
  var c00 = 0;
  c00 = c00 + (a00 + b00 | 0) | 0;
  c16 = c16 + (c00 >>> 16 | 0) | 0;
  c00 = c00 & 65535;
  c16 = c16 + (a16 + b16 | 0) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c32 = c32 + (a32 + b32 | 0) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c48 = c48 + (a48 + b48 | 0) | 0;
  c48 = c48 & 65535;
  return new Long(c16 << 16 | c00, c48 << 16 | c32);
}
function isOdd(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return (_this__u8e3s4.b2_1 & 1) === 1;
}
function lessThan(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) < 0;
}
function invert(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(~_this__u8e3s4.b2_1, ~_this__u8e3s4.c2_1);
}
function divide(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isZero(other)) {
    throw Exception_init_$Create$_0('division by zero');
  } else if (isZero(_this__u8e3s4)) {
    return get_ZERO();
  }
  if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
    if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
      return get_MIN_VALUE();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ONE();
    } else {
      var halfThis = shiftRight(_this__u8e3s4, 1);
      var approx = shiftLeft(divide(halfThis, other), 1);
      if (equalsLong(approx, get_ZERO())) {
        return isNegative(other) ? get_ONE() : get_NEG_ONE();
      } else {
        var rem = subtract(_this__u8e3s4, multiply(other, approx));
        return add(approx, divide(rem, other));
      }
    }
  } else if (equalsLong(other, get_MIN_VALUE())) {
    return get_ZERO();
  }
  if (isNegative(_this__u8e3s4)) {
    var tmp;
    if (isNegative(other)) {
      tmp = divide(negate(_this__u8e3s4), negate(other));
    } else {
      tmp = negate(divide(negate(_this__u8e3s4), other));
    }
    return tmp;
  } else if (isNegative(other)) {
    return negate(divide(_this__u8e3s4, negate(other)));
  }
  var res = get_ZERO();
  var rem_0 = _this__u8e3s4;
  while (greaterThanOrEqual(rem_0, other)) {
    var approxDouble = toNumber(rem_0) / toNumber(other);
    var approx2 = Math.max(1.0, Math.floor(approxDouble));
    var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
    var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
    var approxRes = fromNumber(approx2);
    var approxRem = multiply(approxRes, other);
    while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
      approx2 = approx2 - delta;
      approxRes = fromNumber(approx2);
      approxRem = multiply(approxRes, other);
    }
    if (isZero(approxRes)) {
      approxRes = get_ONE();
    }
    res = add(res, approxRes);
    rem_0 = subtract(rem_0, approxRem);
  }
  return res;
}
function shiftRight(_this__u8e3s4, numBits) {
  _init_properties_boxedLong_kt__v24qrw();
  var numBits_0 = numBits & 63;
  if (numBits_0 === 0) {
    return _this__u8e3s4;
  } else {
    if (numBits_0 < 32) {
      return new Long(_this__u8e3s4.b2_1 >>> numBits_0 | 0 | _this__u8e3s4.c2_1 << (32 - numBits_0 | 0), _this__u8e3s4.c2_1 >> numBits_0);
    } else {
      return new Long(_this__u8e3s4.c2_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.c2_1 >= 0 ? 0 : -1);
    }
  }
}
function shiftLeft(_this__u8e3s4, numBits) {
  _init_properties_boxedLong_kt__v24qrw();
  var numBits_0 = numBits & 63;
  if (numBits_0 === 0) {
    return _this__u8e3s4;
  } else {
    if (numBits_0 < 32) {
      return new Long(_this__u8e3s4.b2_1 << numBits_0, _this__u8e3s4.c2_1 << numBits_0 | (_this__u8e3s4.b2_1 >>> (32 - numBits_0 | 0) | 0));
    } else {
      return new Long(0, _this__u8e3s4.b2_1 << (numBits_0 - 32 | 0));
    }
  }
}
function greaterThan(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) > 0;
}
function greaterThanOrEqual(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) >= 0;
}
function isLongArray(a) {
  _init_properties_boxedLong_kt__v24qrw();
  return isJsArray(a) && a.$type$ === 'LongArray';
}
function longArrayClass$lambda(it) {
  _init_properties_boxedLong_kt__v24qrw();
  return !(it == null) ? isLongArray(it) : false;
}
var properties_initialized_boxedLong_kt_lfwt2;
function _init_properties_boxedLong_kt__v24qrw() {
  if (!properties_initialized_boxedLong_kt_lfwt2) {
    properties_initialized_boxedLong_kt_lfwt2 = true;
    ZERO = fromInt(0);
    ONE = fromInt(1);
    NEG_ONE = fromInt(-1);
    MAX_VALUE = new Long(-1, 2147483647);
    MIN_VALUE = new Long(0, -2147483648);
    TWO_PWR_24_ = fromInt(16777216);
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp = Array;
    longArrayClass = new PrimitiveKClassImpl(tmp, 'LongArray', longArrayClass$lambda);
  }
}
function charSequenceGet(a, index) {
  var tmp;
  if (isString(a)) {
    tmp = charCodeAt(a, index);
  } else {
    tmp = a.b(index);
  }
  return tmp;
}
function isString(a) {
  return typeof a === 'string';
}
function charCodeAt(_this__u8e3s4, index) {
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.charCodeAt(index);
}
function charSequenceLength(a) {
  var tmp;
  if (isString(a)) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = a.length;
  } else {
    tmp = a.a();
  }
  return tmp;
}
function charSequenceSubSequence(a, startIndex, endIndex) {
  var tmp;
  if (isString(a)) {
    tmp = substring(a, startIndex, endIndex);
  } else {
    tmp = a.c(startIndex, endIndex);
  }
  return tmp;
}
function arrayToString(array) {
  return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
}
function contentEqualsInternal(_this__u8e3s4, other) {
  // Inline function 'kotlin.js.asDynamic' call
  var a = _this__u8e3s4;
  // Inline function 'kotlin.js.asDynamic' call
  var b = other;
  if (a === b)
    return true;
  if (a == null || b == null || !isArrayish(b) || a.length != b.length)
    return false;
  var inductionVariable = 0;
  var last = a.length;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!equals(a[i], b[i])) {
        return false;
      }
    }
     while (inductionVariable < last);
  return true;
}
function contentHashCodeInternal(_this__u8e3s4) {
  // Inline function 'kotlin.js.asDynamic' call
  var a = _this__u8e3s4;
  if (a == null)
    return 0;
  var result = 1;
  var inductionVariable = 0;
  var last = a.length;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      result = imul_0(result, 31) + hashCode_0(a[i]) | 0;
    }
     while (inductionVariable < last);
  return result;
}
function arrayToString$lambda(it) {
  return toString_1(it);
}
function compareTo(a, b) {
  var tmp;
  switch (typeof a) {
    case 'number':
      var tmp_0;
      if (typeof b === 'number') {
        tmp_0 = doubleCompareTo(a, b);
      } else {
        if (b instanceof Long) {
          tmp_0 = doubleCompareTo(a, toNumber(b));
        } else {
          tmp_0 = primitiveCompareTo(a, b);
        }
      }

      tmp = tmp_0;
      break;
    case 'string':
    case 'boolean':
    case 'bigint':
      tmp = primitiveCompareTo(a, b);
      break;
    default:
      tmp = compareToDoNotIntrinsicify(a, b);
      break;
  }
  return tmp;
}
function doubleCompareTo(a, b) {
  var tmp;
  if (a < b) {
    tmp = -1;
  } else if (a > b) {
    tmp = 1;
  } else if (a === b) {
    var tmp_0;
    if (a !== 0) {
      tmp_0 = 0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      var ia = 1 / a;
      var tmp_1;
      // Inline function 'kotlin.js.asDynamic' call
      if (ia === 1 / b) {
        tmp_1 = 0;
      } else {
        if (ia < 0) {
          tmp_1 = -1;
        } else {
          tmp_1 = 1;
        }
      }
      tmp_0 = tmp_1;
    }
    tmp = tmp_0;
  } else if (a !== a) {
    tmp = b !== b ? 0 : 1;
  } else {
    tmp = -1;
  }
  return tmp;
}
function primitiveCompareTo(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
function compareToDoNotIntrinsicify(a, b) {
  return a.d(b);
}
function identityHashCode(obj) {
  return getObjectHashCode(obj);
}
function objectCreate(proto) {
  proto = proto === VOID ? null : proto;
  return Object.create(proto);
}
function defineProp(obj, name, getter, setter, enumerable) {
  return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
}
function getObjectHashCode(obj) {
  // Inline function 'kotlin.js.jsIn' call
  if (!('kotlinHashCodeValue$' in obj)) {
    var hash = calculateRandomHash();
    var descriptor = new Object();
    descriptor.value = hash;
    descriptor.enumerable = false;
    Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
  }
  // Inline function 'kotlin.js.unsafeCast' call
  return obj['kotlinHashCodeValue$'];
}
function calculateRandomHash() {
  // Inline function 'kotlin.js.jsBitwiseOr' call
  return Math.random() * 4.294967296E9 | 0;
}
function toString_1(o) {
  var tmp;
  if (o == null) {
    tmp = 'null';
  } else if (isArrayish(o)) {
    tmp = '[...]';
  } else if (!(typeof o.toString === 'function')) {
    tmp = anyToString(o);
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = o.toString();
  }
  return tmp;
}
function anyToString(o) {
  return Object.prototype.toString.call(o);
}
function equals(obj1, obj2) {
  if (obj1 == null) {
    return obj2 == null;
  }
  if (obj2 == null) {
    return false;
  }
  if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
    return obj1.equals(obj2);
  }
  if (obj1 !== obj1) {
    return obj2 !== obj2;
  }
  if (typeof obj1 === 'number' && typeof obj2 === 'number') {
    var tmp;
    if (obj1 === obj2) {
      var tmp_0;
      if (obj1 !== 0) {
        tmp_0 = true;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var tmp_1 = 1 / obj1;
        // Inline function 'kotlin.js.asDynamic' call
        tmp_0 = tmp_1 === 1 / obj2;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  }
  if (isCallableReference(obj1) && isCallableReference(obj2)) {
    if (obj1 === obj2)
      return true;
    if (obj1.$id != obj2.$id)
      return false;
    if (obj1.$flags != obj2.$flags)
      return false;
    if (obj1.$arity != obj2.$arity)
      return false;
    if (obj1.$bound == null && obj2.$bound == null)
      return true;
    if (obj1.$bound === obj2.$bound)
      return true;
    if (!isJsArray(obj1.$bound) || !isJsArray(obj2.$bound))
      return false;
    // Inline function 'kotlin.js.unsafeCast' call
    var bound1 = obj1.$bound;
    // Inline function 'kotlin.js.unsafeCast' call
    var bound2 = obj2.$bound;
    return contentEqualsInternal(bound1, bound2);
  }
  return obj1 === obj2;
}
function hashCode_0(obj) {
  if (obj == null)
    return 0;
  var typeOf = typeof obj;
  var tmp;
  switch (typeOf) {
    case 'object':
      tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
      break;
    case 'function':
      tmp = isCallableReference(obj) ? getCallableReferenceHashCode(obj) : getObjectHashCode(obj);
      break;
    case 'number':
      tmp = getNumberHashCode(obj);
      break;
    case 'boolean':
      // Inline function 'kotlin.js.unsafeCast' call

      tmp = getBooleanHashCode(obj);
      break;
    case 'string':
      tmp = getStringHashCode(String(obj));
      break;
    case 'bigint':
      // Inline function 'kotlin.js.unsafeCast' call

      tmp = getBigIntHashCode(obj);
      break;
    case 'symbol':
      tmp = getSymbolHashCode(obj);
      break;
    default:
      tmp = function () {
        throw new Error('Unexpected typeof `' + typeOf + '`');
      }();
      break;
  }
  return tmp;
}
function getCallableReferenceHashCode(obj) {
  // Inline function 'kotlin.js.unsafeCast' call
  var hash = obj.$flags;
  hash = imul_0(31, hash) + hashCode_0(obj.$id) | 0;
  var tmp = imul_0(31, hash);
  var tmp0_elvis_lhs = obj.$arity;
  // Inline function 'kotlin.js.unsafeCast' call
  hash = tmp + (tmp0_elvis_lhs == null ? -1 : tmp0_elvis_lhs) | 0;
  var bound = obj.$bound;
  if (bound != null && isJsArray(bound)) {
    // Inline function 'kotlin.js.unsafeCast' call
    var boundArray = bound;
    hash = imul_0(31, hash) + contentHashCodeInternal(boundArray) | 0;
  }
  return hash;
}
function getBooleanHashCode(value) {
  return value ? 1231 : 1237;
}
function getStringHashCode(str) {
  var hash = 0;
  var length = str.length;
  var inductionVariable = 0;
  var last = length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.js.asDynamic' call
      var code = str.charCodeAt(i);
      hash = imul_0(hash, 31) + code | 0;
    }
     while (!(i === last));
  return hash;
}
function getBigIntHashCode(value) {
  var shiftNumber = BigInt(32);
  var mask = BigInt(4.294967295E9);
  var bigNumber = abs(value);
  var hashCode = 0;
  var tmp;
  // Inline function 'kotlin.js.internal.isNegative' call
  if (value < 0) {
    tmp = -1;
  } else {
    tmp = 1;
  }
  var signum = tmp;
  $l$loop: while (true) {
    // Inline function 'kotlin.js.internal.isZero' call
    if (!!(bigNumber == 0)) {
      break $l$loop;
    }
    // Inline function 'kotlin.js.internal.and' call
    // Inline function 'kotlin.js.jsBitwiseAnd' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.internal.toNumber' call
    var self_0 = bigNumber & mask;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var chunk = Number(self_0);
    hashCode = imul_0(31, hashCode) + chunk | 0;
    // Inline function 'kotlin.js.internal.shr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bigNumber = bigNumber >> shiftNumber;
  }
  return imul_0(hashCode, signum);
}
function getSymbolHashCode(value) {
  var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
  var cachedHashCode = hashCodeMap.get(value);
  if (cachedHashCode !== VOID)
    return cachedHashCode;
  var hash = calculateRandomHash();
  hashCodeMap.set(value, hash);
  return hash;
}
function symbolIsSharable(symbol) {
  return Symbol.keyFor(symbol) != VOID;
}
function getSymbolMap() {
  if (symbolMap === VOID) {
    symbolMap = new Map();
  }
  return symbolMap;
}
function getSymbolWeakMap() {
  if (symbolWeakMap === VOID) {
    symbolWeakMap = new WeakMap();
  }
  return symbolWeakMap;
}
var symbolMap;
var symbolWeakMap;
function boxIntrinsic(x) {
  // Inline function 'kotlin.error' call
  var message = 'Should be lowered';
  throw IllegalStateException_init_$Create$_0(toString_1(message));
}
function unboxIntrinsic(x) {
  // Inline function 'kotlin.error' call
  var message = 'Should be lowered';
  throw IllegalStateException_init_$Create$_0(toString_1(message));
}
function captureStack(instance, constructorFunction) {
  if (Error.captureStackTrace != null) {
    Error.captureStackTrace(instance, constructorFunction);
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    instance.stack = (new Error()).stack;
  }
}
function protoOf(constructor) {
  return constructor.prototype;
}
function defineMessage(message, cause) {
  var tmp;
  if (isUndefined(message)) {
    var tmp_0;
    if (isUndefined(cause)) {
      tmp_0 = message;
    } else {
      var tmp1_elvis_lhs = cause == null ? null : cause.toString();
      tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
    }
    tmp = tmp_0;
  } else {
    tmp = message == null ? VOID : message;
  }
  return tmp;
}
function isUndefined(value) {
  return value === VOID;
}
function extendThrowable(this_, message, cause) {
  defineFieldOnInstance(this_, 'message', defineMessage(message, cause));
  defineFieldOnInstance(this_, 'cause', cause);
  defineFieldOnInstance(this_, 'name', Object.getPrototypeOf(this_).constructor.name);
}
function defineFieldOnInstance(this_, name, value) {
  Object.defineProperty(this_, name, {configurable: true, writable: true, value: value});
}
function noWhenBranchMatchedException() {
  throw NoWhenBranchMatchedException_init_$Create$();
}
function THROW_NPE() {
  throw NullPointerException_init_$Create$();
}
function THROW_CCE() {
  throw ClassCastException_init_$Create$();
}
function ensureNotNull(v) {
  var tmp;
  if (v == null) {
    THROW_NPE();
  } else {
    tmp = v;
  }
  return tmp;
}
function jsGenerateInterfaceSymbol() {
  return generateInterfaceSymbolById();
}
function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
  var undef = VOID;
  return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor};
}
function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'class';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  if (!(parent == null)) {
    ctor.prototype = Object.create(parent.prototype);
    ctor.prototype.constructor = ctor;
  }
  var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
  ctor.$metadata$ = metadata;
  var prototype = ctor.prototype;
  if (!(interfaces == null)) {
    var inductionVariable = 0;
    var last = interfaces.length;
    while (inductionVariable < last) {
      var i = interfaces[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      Object.assign(prototype, i.prototype);
      prototype[i.Symbol] = true;
    }
  }
  if (kind === 'interface') {
    ctor.Symbol = generateInterfaceSymbolById();
  }
}
function generateInterfaceSymbolById() {
  return '#__interface_' + generateInterfaceId();
}
function generateInterfaceId() {
  if (globalInterfaceId === VOID) {
    globalInterfaceId = 0;
  }
  // Inline function 'kotlin.js.unsafeCast' call
  globalInterfaceId = globalInterfaceId + 1 | 0;
  return globalInterfaceId;
}
var globalInterfaceId;
function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'object';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'interface';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
  initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function primitiveArrayConcat(args) {
  var size_local = 0;
  var inductionVariable = 0;
  var last = args.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = size_local;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      size_local = tmp + args[i].length | 0;
    }
     while (!(i === last));
  var a = args[0];
  // Inline function 'kotlin.js.unsafeCast' call
  var result = new a.constructor(size_local);
  // Inline function 'kotlin.js.asDynamic' call
  if (a.$type$ != null) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'withType' call
    result.$type$ = a.$type$;
  }
  size_local = 0;
  var inductionVariable_0 = 0;
  var last_0 = args.length - 1 | 0;
  if (inductionVariable_0 <= last_0)
    do {
      var i_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var arr = args[i_0];
      var inductionVariable_1 = 0;
      var last_1 = arr.length - 1 | 0;
      if (inductionVariable_1 <= last_1)
        do {
          var j = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var _unary__edvuaz = size_local;
          size_local = _unary__edvuaz + 1 | 0;
          result[_unary__edvuaz] = arr[j];
        }
         while (!(j === last_1));
    }
     while (!(i_0 === last_0));
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return result;
}
function toByte(a) {
  // Inline function 'kotlin.js.unsafeCast' call
  return a << 24 >> 24;
}
function numberToInt(a) {
  var tmp;
  if (a instanceof Long) {
    tmp = convertToInt(a);
  } else {
    tmp = doubleToInt(a);
  }
  return tmp;
}
function doubleToInt(a) {
  var tmp;
  if (a > 2147483647) {
    tmp = 2147483647;
  } else if (a < -2147483648) {
    tmp = -2147483648;
  } else {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    tmp = a | 0;
  }
  return tmp;
}
function toShort(a) {
  // Inline function 'kotlin.js.unsafeCast' call
  return a << 16 >> 16;
}
function numberToChar(a) {
  // Inline function 'kotlin.toUShort' call
  var this_0 = numberToInt(a);
  var tmp$ret$0 = _UShort___init__impl__jigrne(toShort(this_0));
  return _Char___init__impl__6a9atx_0(tmp$ret$0);
}
function DoubleCompanionObject() {
  this.MIN_VALUE = 4.9E-324;
  this.MAX_VALUE = 1.7976931348623157E308;
  this.POSITIVE_INFINITY = Infinity;
  this.NEGATIVE_INFINITY = -Infinity;
  this.NaN = NaN;
  this.SIZE_BYTES = 8;
  this.SIZE_BITS = 64;
}
protoOf(DoubleCompanionObject).f2 = function () {
  return this.MIN_VALUE;
};
protoOf(DoubleCompanionObject).g2 = function () {
  return this.MAX_VALUE;
};
protoOf(DoubleCompanionObject).h2 = function () {
  return this.POSITIVE_INFINITY;
};
protoOf(DoubleCompanionObject).i2 = function () {
  return this.NEGATIVE_INFINITY;
};
protoOf(DoubleCompanionObject).j2 = function () {
  return this.NaN;
};
protoOf(DoubleCompanionObject).k2 = function () {
  return this.SIZE_BYTES;
};
protoOf(DoubleCompanionObject).l2 = function () {
  return this.SIZE_BITS;
};
var DoubleCompanionObject_instance;
function DoubleCompanionObject_getInstance() {
  return DoubleCompanionObject_instance;
}
function numberRangeToNumber(start, endInclusive) {
  return new IntRange(start, endInclusive);
}
function get_propertyRefClassMetadataCache() {
  _init_properties_reflectRuntime_kt__5r4uu3();
  return propertyRefClassMetadataCache;
}
var propertyRefClassMetadataCache;
function metadataObject() {
  _init_properties_reflectRuntime_kt__5r4uu3();
  return createMetadata('class', VOID, VOID, VOID, VOID, VOID);
}
function getPropertyCallableRef(name, paramCount, superType, getter, setter, linkageError) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  getter.get = getter;
  getter.set = setter;
  getter.callableName = name;
  // Inline function 'kotlin.js.unsafeCast' call
  return getPropertyRefClass(getter, getKPropMetadata(paramCount, setter), superType);
}
function getPropertyRefClass(obj, metadata, superType) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  obj.$metadata$ = metadata;
  obj.constructor = obj;
  var symbol = superType.Symbol;
  if (symbol != null) {
    // Inline function 'kotlin.js.asDynamic' call
    obj[symbol] = true;
  }
  Object.assign(obj, superType.prototype);
  return obj;
}
function getKPropMetadata(paramCount, setter) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  return get_propertyRefClassMetadataCache()[paramCount][setter == null ? 0 : 1];
}
function constructCallableReference(callable, arity, flags, signatureId, name, bounds) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  callable.callableName = name;
  callable.$flags = flags;
  callable.$arity = arity;
  callable.$id = signatureId;
  callable.$bound = bounds;
  return callable;
}
var properties_initialized_reflectRuntime_kt_inkhwd;
function _init_properties_reflectRuntime_kt__5r4uu3() {
  if (!properties_initialized_reflectRuntime_kt_inkhwd) {
    properties_initialized_reflectRuntime_kt_inkhwd = true;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = [metadataObject(), metadataObject()];
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = [metadataObject(), metadataObject()];
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    propertyRefClassMetadataCache = [tmp, tmp_0, [metadataObject(), metadataObject()]];
  }
}
function isArrayish(o) {
  return isJsArray(o) || isView(o);
}
function isJsArray(obj) {
  // Inline function 'kotlin.js.unsafeCast' call
  return Array.isArray(obj);
}
function isCallableReference(value) {
  return typeof value === 'function' && value.$flags != null && value.$arity != null;
}
function isInterface(obj, iface) {
  return obj[iface.Symbol] === true;
}
function isArray(obj) {
  var tmp;
  if (isJsArray(obj)) {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = !obj.$type$;
  } else {
    tmp = false;
  }
  return tmp;
}
function isNumber(a) {
  var tmp;
  if (typeof a === 'number') {
    tmp = true;
  } else {
    tmp = a instanceof Long;
  }
  return tmp;
}
function isComparable(value) {
  var type = typeof value;
  return type === 'string' || type === 'boolean' || isNumber(value) || isInterface(value, Comparable);
}
function isCharSequence(value) {
  return typeof value === 'string' || isInterface(value, CharSequence);
}
function get_VOID() {
  _init_properties_void_kt__3zg9as();
  return VOID;
}
var VOID;
var properties_initialized_void_kt_e4ret2;
function _init_properties_void_kt__3zg9as() {
  if (!properties_initialized_void_kt_e4ret2) {
    properties_initialized_void_kt_e4ret2 = true;
    VOID = void 0;
  }
}
function copyOf(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.require' call
  if (!(newSize >= 0)) {
    var message = 'Invalid new array size: ' + newSize + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var size = _this__u8e3s4.length;
  var tmp;
  if (newSize < 16 || size < 16) {
    tmp = fillFrom(_this__u8e3s4, new Int32Array(newSize));
  } else if (newSize > size) {
    // Inline function 'kotlin.also' call
    var this_0 = new Int32Array(newSize);
    // Inline function 'kotlin.js.asDynamic' call
    this_0.set(_this__u8e3s4);
    tmp = this_0;
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.slice(0, newSize);
  }
  return tmp;
}
function copyOf_0(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.require' call
  if (!(newSize >= 0)) {
    var message = 'Invalid new array size: ' + newSize + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return arrayCopyResize(_this__u8e3s4, newSize, null);
}
function asList(_this__u8e3s4) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return new ArrayList(_this__u8e3s4);
}
function sortWith(_this__u8e3s4, comparator) {
  if (_this__u8e3s4.length > 1) {
    sortArrayWith(_this__u8e3s4, comparator);
  }
}
function fill(_this__u8e3s4, element, fromIndex, toIndex) {
  fromIndex = fromIndex === VOID ? 0 : fromIndex;
  toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
  Companion_instance_5.n2(fromIndex, toIndex, _this__u8e3s4.length);
  // Inline function 'kotlin.js.nativeFill' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4.fill(element, fromIndex, toIndex);
}
function copyOf_1(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.require' call
  if (!(newSize >= 0)) {
    var message = 'Invalid new array size: ' + newSize + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var size = _this__u8e3s4.length;
  var tmp;
  if (newSize < 16 || size < 16) {
    tmp = fillFrom(_this__u8e3s4, new Int8Array(newSize));
  } else if (newSize > size) {
    // Inline function 'kotlin.also' call
    var this_0 = new Int8Array(newSize);
    // Inline function 'kotlin.js.asDynamic' call
    this_0.set(_this__u8e3s4);
    tmp = this_0;
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.slice(0, newSize);
  }
  return tmp;
}
function contentEquals(_this__u8e3s4, other) {
  return contentEqualsInternal(_this__u8e3s4, other);
}
function copyOfRange(_this__u8e3s4, fromIndex, toIndex) {
  Companion_instance_5.n2(fromIndex, toIndex, _this__u8e3s4.length);
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.slice(fromIndex, toIndex);
}
function decodeVarLenBase64(base64, fromBase64, resultLength) {
  var result = new Int32Array(resultLength);
  var index = 0;
  var int = 0;
  var shift = 0;
  var inductionVariable = 0;
  var last = base64.length;
  while (inductionVariable < last) {
    var char = charCodeAt(base64, inductionVariable);
    inductionVariable = inductionVariable + 1 | 0;
    // Inline function 'kotlin.code' call
    var sixBit = fromBase64[Char__toInt_impl_vasixd(char)];
    int = int | (sixBit & 31) << shift;
    if (sixBit < 32) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      result[_unary__edvuaz] = int;
      int = 0;
      shift = 0;
    } else {
      shift = shift + 5 | 0;
    }
  }
  return result;
}
function reverse(_this__u8e3s4) {
  var midPoint = (_this__u8e3s4.l() / 2 | 0) - 1 | 0;
  if (midPoint < 0)
    return Unit_instance;
  var reverseIndex = get_lastIndex_2(_this__u8e3s4);
  var inductionVariable = 0;
  if (inductionVariable <= midPoint)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = _this__u8e3s4.k(index);
      _this__u8e3s4.u(index, _this__u8e3s4.k(reverseIndex));
      _this__u8e3s4.u(reverseIndex, tmp);
      reverseIndex = reverseIndex - 1 | 0;
    }
     while (!(index === midPoint));
}
function isDigitImpl(_this__u8e3s4) {
  return digitToIntImpl(_this__u8e3s4) >= 0;
}
function digitToIntImpl(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  var index = binarySearchRange(Digit_getInstance().o2_1, ch);
  var diff = ch - Digit_getInstance().o2_1[index] | 0;
  return diff < 10 ? diff : -1;
}
function binarySearchRange(array, needle) {
  var bottom = 0;
  var top = array.length - 1 | 0;
  var middle = -1;
  var value = 0;
  while (bottom <= top) {
    middle = (bottom + top | 0) / 2 | 0;
    value = array[middle];
    if (needle > value)
      bottom = middle + 1 | 0;
    else if (needle === value)
      return middle;
    else
      top = middle - 1 | 0;
  }
  return middle - (needle < value ? 1 : 0) | 0;
}
function Digit() {
  Digit_instance = this;
  var tmp = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp.o2_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296]);
}
var Digit_instance;
function Digit_getInstance() {
  if (Digit_instance == null)
    new Digit();
  return Digit_instance;
}
function isLetterImpl(_this__u8e3s4) {
  return !(getLetterType(_this__u8e3s4) === 0);
}
function getLetterType(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  var index = binarySearchRange(Letter_getInstance().p2_1, ch);
  var rangeStart = Letter_getInstance().p2_1[index];
  var rangeEnd = (rangeStart + Letter_getInstance().q2_1[index] | 0) - 1 | 0;
  var code = Letter_getInstance().r2_1[index];
  if (ch > rangeEnd) {
    return 0;
  }
  var lastTwoBits = code & 3;
  if (lastTwoBits === 0) {
    var shift = 2;
    var threshold = rangeStart;
    var inductionVariable = 0;
    if (inductionVariable <= 1)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        threshold = threshold + (code >> shift & 127) | 0;
        if (threshold > ch) {
          return 3;
        }
        shift = shift + 7 | 0;
        threshold = threshold + (code >> shift & 127) | 0;
        if (threshold > ch) {
          return 0;
        }
        shift = shift + 7 | 0;
      }
       while (inductionVariable <= 1);
    return 3;
  }
  if (code <= 7) {
    return lastTwoBits;
  }
  var distance = ch - rangeStart | 0;
  var shift_0 = code <= 31 ? distance % 2 | 0 : distance;
  return code >> imul_0(2, shift_0) & 3;
}
function Letter() {
  Letter_instance = this;
  var toBase64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  var fromBase64 = new Int32Array(128);
  var inductionVariable = 0;
  var last = charSequenceLength(toBase64) - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.code' call
      var this_0 = charCodeAt(toBase64, i);
      fromBase64[Char__toInt_impl_vasixd(this_0)] = i;
    }
     while (inductionVariable <= last);
  var rangeStartDiff = 'hCgBpCQGYHZH5BRpBPPPPPPRMP5BPPlCPP6BkEPPPPcPXPzBvBrB3BOiDoBHwD+E3DauCnFmBmB2D6E1BlBTiBmBlBP5BhBiBrBvBjBqBnBPRtBiCmCtBlB0BmB5BiB7BmBgEmChBZgCoEoGVpBSfRhBPqKQ2BwBYoFgB4CJuTiEvBuCuDrF5DgEgFlJ1DgFmBQtBsBRGsB+BPiBlD1EIjDPRPPPQPPPPPGQSQS/DxENVNU+B9zCwBwBPPCkDPNnBPqDYY1R8B7FkFgTgwGgwUwmBgKwBuBScmEP/BPPPPPPrBP8B7F1B/ErBqC6B7BiBmBfQsBUwCw/KwqIwLwETPcPjQgJxFgBlBsD';
  var diff = decodeVarLenBase64(rangeStartDiff, fromBase64, 222);
  var start = new Int32Array(diff.length);
  var inductionVariable_0 = 0;
  var last_0 = diff.length - 1 | 0;
  if (inductionVariable_0 <= last_0)
    do {
      var i_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      if (i_0 === 0) {
        start[i_0] = diff[i_0];
      } else {
        start[i_0] = start[i_0 - 1 | 0] + diff[i_0] | 0;
      }
    }
     while (inductionVariable_0 <= last_0);
  this.p2_1 = start;
  var rangeLength = 'aaMBXHYH5BRpBPPPPPPRMP5BPPlCPPzBDOOPPcPXPzBvBjB3BOhDmBBpB7DoDYxB+EiBP1DoExBkBQhBekBPmBgBhBctBiBMWOOXhCsBpBkBUV3Ba4BkB0DlCgBXgBtD4FSdBfPhBPpKP0BvBXjEQ2CGsT8DhBtCqDpFvD1D3E0IrD2EkBJrBDOBsB+BPiBlB1EIjDPPPPPPPPPPPGPPMNLsBNPNPKCvBvBPPCkDPBmBPhDXXgD4B6FzEgDguG9vUtkB9JcuBSckEP/BPPPPPPBPf4FrBjEhBpC3B5BKaWPrBOwCk/KsCuLqDHPbPxPsFtEaaqDL';
  this.q2_1 = decodeVarLenBase64(rangeLength, fromBase64, 222);
  var rangeCategory = 'GFjgggUHGGFFZZZmzpz5qB6s6020B60ptltB6smt2sB60mz22B1+vv+8BZZ5s2850BW5q1ymtB506smzBF3q1q1qB1q1q1+Bgii4wDTm74g3KiggxqM60q1q1Bq1o1q1BF1qlrqrBZ2q5wprBGFZWWZGHFsjiooLowgmOowjkwCkgoiIk7ligGogiioBkwkiYkzj2oNoi+sbkwj04DghhkQ8wgiYkgoioDsgnkwC4gikQ//v+85BkwvoIsgoyI4yguI0whiwEowri4CoghsJowgqYowgm4DkwgsY/nwnzPowhmYkg6wI8yggZswikwHgxgmIoxgqYkwgk4DkxgmIkgoioBsgssoBgzgyI8g9gL8g9kI0wgwJoxgkoC0wgioFkw/wI0w53iF4gioYowjmgBHGq1qkgwBF1q1q8qBHwghuIwghyKk0goQkwgoQk3goQHGFHkyg0pBgxj6IoinkxDswno7Ikwhz9Bo0gioB8z48Rwli0xN0mpjoX8w78pDwltoqKHFGGwwgsIHFH3q1q16BFHWFZ1q10q1B2qlwq1B1q10q1B2q1yq1B6q1gq1Biq1qhxBir1qp1Bqt1q1qB1g1q1+B//3q16B///q1qBH/qlqq9Bholqq9B1i00a1q10qD1op1HkwmigEigiy6Cptogq1Bixo1kDq7/j00B2qgoBWGFm1lz50B6s5q1+BGWhggzhwBFFhgk4//Bo2jigE8wguI8wguI8wgugUog1qoB4qjmIwwi2KgkYHHH4lBgiFWkgIWoghssMmz5smrBZ3q1y50B5sm7gzBtz1smzB5smz50BqzqtmzB5sgzqzBF2/9//5BowgoIwmnkzPkwgk4C8ys65BkgoqI0wgy6FghquZo2giY0ghiIsgh24B4ghsQ8QF/v1q1OFs0O8iCHHF1qggz/B8wg6Iznv+//B08QgohsjK0QGFk7hsQ4gB';
  this.r2_1 = decodeVarLenBase64(rangeCategory, fromBase64, 222);
}
var Letter_instance;
function Letter_getInstance() {
  if (Letter_instance == null)
    new Letter();
  return Letter_instance;
}
function isWhitespaceImpl(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  return (9 <= ch ? ch <= 13 : false) || (28 <= ch ? ch <= 32 : false) || ch === 160 || (ch > 4096 && (ch === 5760 || (8192 <= ch ? ch <= 8202 : false) || ch === 8232 || ch === 8233 || ch === 8239 || ch === 8287 || ch === 12288));
}
function Comparator() {
}
function isNaN_0(_this__u8e3s4) {
  return !(_this__u8e3s4 === _this__u8e3s4);
}
function takeHighestOneBit(_this__u8e3s4) {
  var tmp;
  if (_this__u8e3s4 === 0) {
    tmp = 0;
  } else {
    // Inline function 'kotlin.countLeadingZeroBits' call
    tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
  }
  return tmp;
}
function isInfinite(_this__u8e3s4) {
  return _this__u8e3s4 === Infinity || _this__u8e3s4 === -Infinity;
}
function isFinite(_this__u8e3s4) {
  return !isInfinite(_this__u8e3s4) && !isNaN_0(_this__u8e3s4);
}
function toRawBits(_this__u8e3s4) {
  return doubleToRawBits(_this__u8e3s4);
}
function Unit() {
}
protoOf(Unit).toString = function () {
  return 'kotlin.Unit';
};
var Unit_instance;
function Unit_getInstance() {
  return Unit_instance;
}
function copyToArray(collection) {
  var tmp;
  // Inline function 'kotlin.js.asDynamic' call
  if (collection.toArray !== undefined) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = collection.toArray();
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = collectionToArray(collection);
  }
  return tmp;
}
function checkIndexOverflow(index) {
  if (index < 0) {
    throwIndexOverflow();
  }
  return index;
}
function arrayCopy(source, destination, destinationOffset, startIndex, endIndex) {
  Companion_instance_5.n2(startIndex, endIndex, source.length);
  var rangeSize = endIndex - startIndex | 0;
  Companion_instance_5.n2(destinationOffset, destinationOffset + rangeSize | 0, destination.length);
  if (isView(destination) && isView(source)) {
    // Inline function 'kotlin.js.asDynamic' call
    var subrange = source.subarray(startIndex, endIndex);
    // Inline function 'kotlin.js.asDynamic' call
    destination.set(subrange, destinationOffset);
  } else {
    if (!(source === destination) || destinationOffset <= startIndex) {
      var inductionVariable = 0;
      if (inductionVariable < rangeSize)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          destination[destinationOffset + index | 0] = source[startIndex + index | 0];
        }
         while (inductionVariable < rangeSize);
    } else {
      var inductionVariable_0 = rangeSize - 1 | 0;
      if (0 <= inductionVariable_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + -1 | 0;
          destination[destinationOffset + index_0 | 0] = source[startIndex + index_0 | 0];
        }
         while (0 <= inductionVariable_0);
    }
  }
}
function terminateCollectionToArray(collectionSize, array) {
  return array;
}
function collectionToArray(collection) {
  return collectionToArrayCommonImpl(collection);
}
function arrayOfNulls(reference, size) {
  // Inline function 'kotlin.arrayOfNulls' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return Array(size);
}
function listOf(element) {
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$0 = [element];
  return new ArrayList(tmp$ret$0);
}
function shuffled(_this__u8e3s4) {
  // Inline function 'kotlin.apply' call
  var this_0 = toMutableList_0(_this__u8e3s4);
  shuffle_0(this_0);
  return this_0;
}
function checkCountOverflow(count) {
  if (count < 0) {
    throwCountOverflow();
  }
  return count;
}
function mapCapacity(expectedSize) {
  return expectedSize;
}
function sortWith_0(_this__u8e3s4, comparator) {
  collectionsSort(_this__u8e3s4, comparator);
}
function mapOf(pair) {
  return hashMapOf([pair]);
}
function shuffle_0(_this__u8e3s4) {
  return shuffle(_this__u8e3s4, Default_getInstance());
}
function collectionsSort(list, comparator) {
  if (list.l() <= 1)
    return Unit_instance;
  var array = copyToArray(list);
  sortArrayWith(array, comparator);
  var inductionVariable = 0;
  var last = array.length;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      list.u(i, array[i]);
    }
     while (inductionVariable < last);
}
function setOf(element) {
  return hashSetOf([element]);
}
function AbstractMutableCollection() {
  AbstractCollection.call(this);
}
protoOf(AbstractMutableCollection).s2 = function (element) {
  this.t2();
  var iterator = this.g();
  while (iterator.h()) {
    if (equals(iterator.i(), element)) {
      iterator.u2();
      return true;
    }
  }
  return false;
};
protoOf(AbstractMutableCollection).p = function (elements) {
  this.t2();
  var modified = false;
  var _iterator__ex2g4s = elements.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (this.f(element))
      modified = true;
  }
  return modified;
};
protoOf(AbstractMutableCollection).v2 = function () {
  this.t2();
  var iterator = this.g();
  while (iterator.h()) {
    iterator.i();
    iterator.u2();
  }
};
protoOf(AbstractMutableCollection).toJSON = function () {
  return this.toArray();
};
protoOf(AbstractMutableCollection).t2 = function () {
};
function IteratorImpl($outer) {
  this.y2_1 = $outer;
  this.w2_1 = 0;
  this.x2_1 = -1;
}
protoOf(IteratorImpl).h = function () {
  return this.w2_1 < this.y2_1.l();
};
protoOf(IteratorImpl).i = function () {
  if (!this.h())
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.w2_1;
  this.w2_1 = _unary__edvuaz + 1 | 0;
  tmp.x2_1 = _unary__edvuaz;
  return this.y2_1.k(this.x2_1);
};
protoOf(IteratorImpl).u2 = function () {
  // Inline function 'kotlin.check' call
  if (!!(this.x2_1 === -1)) {
    var message = 'Call next() or previous() before removing element from the iterator.';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  this.y2_1.a3(this.x2_1);
  this.w2_1 = this.x2_1;
  this.x2_1 = -1;
};
function ListIteratorImpl($outer, index) {
  this.e3_1 = $outer;
  IteratorImpl.call(this, $outer);
  Companion_instance_5.f3(index, this.e3_1.l());
  this.w2_1 = index;
}
protoOf(ListIteratorImpl).g3 = function () {
  return this.w2_1 > 0;
};
protoOf(ListIteratorImpl).h3 = function () {
  return this.w2_1;
};
protoOf(ListIteratorImpl).i3 = function () {
  if (!this.g3())
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  this.w2_1 = this.w2_1 - 1 | 0;
  tmp.x2_1 = this.w2_1;
  return this.e3_1.k(this.x2_1);
};
protoOf(ListIteratorImpl).j3 = function () {
  return this.w2_1 - 1 | 0;
};
function SubList(list, fromIndex, toIndex) {
  AbstractMutableList.call(this);
  this.l3_1 = list;
  this.m3_1 = fromIndex;
  this.n3_1 = 0;
  Companion_instance_5.n2(this.m3_1, toIndex, this.l3_1.l());
  this.n3_1 = toIndex - this.m3_1 | 0;
}
protoOf(SubList).o3 = function (index, element) {
  Companion_instance_5.f3(index, this.n3_1);
  this.l3_1.o3(this.m3_1 + index | 0, element);
  this.n3_1 = this.n3_1 + 1 | 0;
};
protoOf(SubList).k = function (index) {
  Companion_instance_5.p3(index, this.n3_1);
  return this.l3_1.k(this.m3_1 + index | 0);
};
protoOf(SubList).a3 = function (index) {
  Companion_instance_5.p3(index, this.n3_1);
  var result = this.l3_1.a3(this.m3_1 + index | 0);
  this.n3_1 = this.n3_1 - 1 | 0;
  return result;
};
protoOf(SubList).u = function (index, element) {
  Companion_instance_5.p3(index, this.n3_1);
  return this.l3_1.u(this.m3_1 + index | 0, element);
};
protoOf(SubList).q3 = function (fromIndex, toIndex) {
  this.l3_1.q3(this.m3_1 + fromIndex | 0, this.m3_1 + toIndex | 0);
  this.n3_1 = this.n3_1 - (toIndex - fromIndex | 0) | 0;
};
protoOf(SubList).l = function () {
  return this.n3_1;
};
protoOf(SubList).t2 = function () {
  return this.l3_1.t2();
};
function AbstractMutableList() {
  AbstractMutableCollection.call(this);
  this.z2_1 = 0;
}
protoOf(AbstractMutableList).f = function (element) {
  this.t2();
  this.o3(this.l(), element);
  return true;
};
protoOf(AbstractMutableList).v2 = function () {
  this.t2();
  this.q3(0, this.l());
};
protoOf(AbstractMutableList).g = function () {
  return new IteratorImpl(this);
};
protoOf(AbstractMutableList).r = function (element) {
  return this.s(element) >= 0;
};
protoOf(AbstractMutableList).s = function (element) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.indexOfFirst' call
    var index = 0;
    var _iterator__ex2g4s = this.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      if (equals(item, element)) {
        tmp$ret$0 = index;
        break $l$block;
      }
      index = index + 1 | 0;
    }
    tmp$ret$0 = -1;
  }
  return tmp$ret$0;
};
protoOf(AbstractMutableList).q = function (index) {
  return new ListIteratorImpl(this, index);
};
protoOf(AbstractMutableList).n1 = function (fromIndex, toIndex) {
  return new SubList(this, fromIndex, toIndex);
};
protoOf(AbstractMutableList).q3 = function (fromIndex, toIndex) {
  var iterator = this.q(fromIndex);
  // Inline function 'kotlin.repeat' call
  var times = toIndex - fromIndex | 0;
  var inductionVariable = 0;
  if (inductionVariable < times)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      iterator.i();
      iterator.u2();
    }
     while (inductionVariable < times);
};
protoOf(AbstractMutableList).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtList) : false))
    return false;
  return Companion_instance_5.r3(this, other);
};
protoOf(AbstractMutableList).hashCode = function () {
  return Companion_instance_5.s3(this);
};
function AbstractMutableMap() {
  AbstractMap.call(this);
  this.v3_1 = null;
  this.w3_1 = null;
}
protoOf(AbstractMutableMap).x3 = function () {
  return new HashMapKeysDefault(this);
};
protoOf(AbstractMutableMap).y3 = function () {
  return new HashMapValuesDefault(this);
};
protoOf(AbstractMutableMap).z3 = function () {
  var tmp0_elvis_lhs = this.v3_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = this.x3();
    this.v3_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(AbstractMutableMap).a4 = function () {
  var tmp0_elvis_lhs = this.w3_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = this.y3();
    this.w3_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(AbstractMutableMap).v2 = function () {
  this.t1().v2();
};
protoOf(AbstractMutableMap).c4 = function (key) {
  this.t2();
  var iter = this.t1().g();
  while (iter.h()) {
    var entry = iter.i();
    var k = entry.o1();
    if (equals(key, k)) {
      var value = entry.p1();
      iter.u2();
      return value;
    }
  }
  return null;
};
protoOf(AbstractMutableMap).t2 = function () {
};
function AbstractMutableSet() {
  AbstractMutableCollection.call(this);
}
protoOf(AbstractMutableSet).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtSet) : false))
    return false;
  return Companion_instance_7.g4(this, other);
};
protoOf(AbstractMutableSet).hashCode = function () {
  return Companion_instance_7.h4(this);
};
function arrayOfUninitializedElements(capacity) {
  // Inline function 'kotlin.require' call
  if (!(capacity >= 0)) {
    var message = 'capacity must be non-negative.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.arrayOfNulls' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return Array(capacity);
}
function resetRange(_this__u8e3s4, fromIndex, toIndex) {
  // Inline function 'kotlin.js.nativeFill' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4.fill(null, fromIndex, toIndex);
}
function copyOfUninitializedElements(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return copyOf_0(_this__u8e3s4, newSize);
}
function resetAt(_this__u8e3s4, index) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4[index] = null;
}
function Companion_2() {
  Companion_instance_2 = this;
  var tmp = this;
  // Inline function 'kotlin.also' call
  var this_0 = ArrayList_init_$Create$_0(0);
  this_0.o_1 = true;
  tmp.i4_1 = this_0;
}
var Companion_instance_2;
function Companion_getInstance_2() {
  if (Companion_instance_2 == null)
    new Companion_2();
  return Companion_instance_2;
}
function ArrayList_init_$Init$($this) {
  // Inline function 'kotlin.emptyArray' call
  var tmp$ret$0 = [];
  ArrayList.call($this, tmp$ret$0);
  return $this;
}
function ArrayList_init_$Create$() {
  return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
}
function ArrayList_init_$Init$_0(initialCapacity, $this) {
  // Inline function 'kotlin.emptyArray' call
  var tmp$ret$0 = [];
  ArrayList.call($this, tmp$ret$0);
  // Inline function 'kotlin.require' call
  if (!(initialCapacity >= 0)) {
    var message = 'Negative initial capacity: ' + initialCapacity;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return $this;
}
function ArrayList_init_$Create$_0(initialCapacity) {
  return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
}
function ArrayList_init_$Init$_1(elements, $this) {
  // Inline function 'kotlin.collections.toTypedArray' call
  var tmp$ret$0 = copyToArray(elements);
  ArrayList.call($this, tmp$ret$0);
  return $this;
}
function ArrayList_init_$Create$_1(elements) {
  return ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
}
function increaseLength($this, amount) {
  var previous = $this.l();
  // Inline function 'kotlin.js.asDynamic' call
  $this.n_1.length = $this.l() + amount | 0;
  return previous;
}
function rangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  Companion_instance_5.p3(index, $this.l());
  return index;
}
function insertionRangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  Companion_instance_5.f3(index, $this.l());
  return index;
}
function ArrayList(array) {
  Companion_getInstance_2();
  AbstractMutableList.call(this);
  this.n_1 = array;
  this.o_1 = false;
}
protoOf(ArrayList).l = function () {
  return this.n_1.length;
};
protoOf(ArrayList).k = function (index) {
  return this.n_1[rangeCheck(this, index)];
};
protoOf(ArrayList).u = function (index, element) {
  this.t2();
  rangeCheck(this, index);
  // Inline function 'kotlin.apply' call
  var this_0 = this.n_1[index];
  this.n_1[index] = element;
  return this_0;
};
protoOf(ArrayList).f = function (element) {
  this.t2();
  // Inline function 'kotlin.js.asDynamic' call
  this.n_1.push(element);
  this.z2_1 = this.z2_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).o3 = function (index, element) {
  this.t2();
  // Inline function 'kotlin.js.asDynamic' call
  this.n_1.splice(insertionRangeCheck(this, index), 0, element);
  this.z2_1 = this.z2_1 + 1 | 0;
};
protoOf(ArrayList).p = function (elements) {
  this.t2();
  if (elements.j())
    return false;
  var offset = increaseLength(this, elements.l());
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s = elements.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var index_0 = checkIndexOverflow(_unary__edvuaz);
    this.n_1[offset + index_0 | 0] = item;
  }
  this.z2_1 = this.z2_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).a3 = function (index) {
  this.t2();
  rangeCheck(this, index);
  this.z2_1 = this.z2_1 + 1 | 0;
  var tmp;
  if (index === get_lastIndex_2(this)) {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = this.n_1.pop();
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = this.n_1.splice(index, 1)[0];
  }
  return tmp;
};
protoOf(ArrayList).s2 = function (element) {
  this.t2();
  var inductionVariable = 0;
  var last = this.n_1.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (equals(this.n_1[index], element)) {
        // Inline function 'kotlin.js.asDynamic' call
        this.n_1.splice(index, 1);
        this.z2_1 = this.z2_1 + 1 | 0;
        return true;
      }
    }
     while (inductionVariable <= last);
  return false;
};
protoOf(ArrayList).q3 = function (fromIndex, toIndex) {
  this.t2();
  this.z2_1 = this.z2_1 + 1 | 0;
  // Inline function 'kotlin.js.asDynamic' call
  this.n_1.splice(fromIndex, toIndex - fromIndex | 0);
};
protoOf(ArrayList).v2 = function () {
  this.t2();
  var tmp = this;
  // Inline function 'kotlin.emptyArray' call
  tmp.n_1 = [];
  this.z2_1 = this.z2_1 + 1 | 0;
};
protoOf(ArrayList).s = function (element) {
  return indexOf(this.n_1, element);
};
protoOf(ArrayList).toString = function () {
  return arrayToString(this.n_1);
};
protoOf(ArrayList).j4 = function () {
  return [].slice.call(this.n_1);
};
protoOf(ArrayList).toArray = function () {
  return this.j4();
};
protoOf(ArrayList).t2 = function () {
  if (this.o_1)
    throw UnsupportedOperationException_init_$Create$();
};
var _stableSortingIsSupported;
function sortArrayWith(array, comparator) {
  if (getStableSortingIsSupported()) {
    var comparison = sortArrayWith$lambda(comparator);
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    mergeSort(array, 0, get_lastIndex(array), comparator);
  }
}
function getStableSortingIsSupported() {
  var tmp0_safe_receiver = _stableSortingIsSupported;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp0_safe_receiver;
  }
  _stableSortingIsSupported = false;
  // Inline function 'kotlin.js.unsafeCast' call
  var array = [];
  var inductionVariable = 0;
  if (inductionVariable < 600)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.js.asDynamic' call
      array.push(index);
    }
     while (inductionVariable < 600);
  var comparison = getStableSortingIsSupported$lambda;
  // Inline function 'kotlin.js.asDynamic' call
  array.sort(comparison);
  var inductionVariable_0 = 1;
  var last = array.length;
  if (inductionVariable_0 < last)
    do {
      var index_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var a = array[index_0 - 1 | 0];
      var b = array[index_0];
      if ((a & 3) === (b & 3) && a >= b)
        return false;
    }
     while (inductionVariable_0 < last);
  _stableSortingIsSupported = true;
  return true;
}
function mergeSort(array, start, endInclusive, comparator) {
  // Inline function 'kotlin.arrayOfNulls' call
  var size = array.length;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var buffer = Array(size);
  var result = mergeSort_0(array, buffer, start, endInclusive, comparator);
  if (!(result === array)) {
    var inductionVariable = start;
    if (inductionVariable <= endInclusive)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        array[i] = result[i];
      }
       while (!(i === endInclusive));
  }
}
function mergeSort_0(array, buffer, start, end, comparator) {
  if (start === end) {
    return array;
  }
  var median = (start + end | 0) / 2 | 0;
  var left = mergeSort_0(array, buffer, start, median, comparator);
  var right = mergeSort_0(array, buffer, median + 1 | 0, end, comparator);
  var target = left === buffer ? array : buffer;
  var leftIndex = start;
  var rightIndex = median + 1 | 0;
  var inductionVariable = start;
  if (inductionVariable <= end)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (leftIndex <= median && rightIndex <= end) {
        var leftValue = left[leftIndex];
        var rightValue = right[rightIndex];
        if (comparator.compare(leftValue, rightValue) <= 0) {
          target[i] = leftValue;
          leftIndex = leftIndex + 1 | 0;
        } else {
          target[i] = rightValue;
          rightIndex = rightIndex + 1 | 0;
        }
      } else if (leftIndex <= median) {
        target[i] = left[leftIndex];
        leftIndex = leftIndex + 1 | 0;
      } else {
        target[i] = right[rightIndex];
        rightIndex = rightIndex + 1 | 0;
      }
    }
     while (!(i === end));
  return target;
}
function sortArrayWith$lambda($comparator) {
  return function (a, b) {
    return $comparator.compare(a, b);
  };
}
function getStableSortingIsSupported$lambda(a, b) {
  return (a & 3) - (b & 3) | 0;
}
function HashMap_init_$Init$(internalMap, $this) {
  AbstractMutableMap.call($this);
  HashMap.call($this);
  $this.o4_1 = internalMap;
  return $this;
}
function HashMap_init_$Init$_0($this) {
  HashMap_init_$Init$(InternalHashMap_init_$Create$(), $this);
  return $this;
}
function HashMap_init_$Create$() {
  return HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
}
function HashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
  HashMap_init_$Init$(InternalHashMap_init_$Create$_2(initialCapacity, loadFactor), $this);
  return $this;
}
function HashMap_init_$Init$_2(initialCapacity, $this) {
  HashMap_init_$Init$_1(initialCapacity, 1.0, $this);
  return $this;
}
function HashMap_init_$Create$_0(initialCapacity) {
  return HashMap_init_$Init$_2(initialCapacity, objectCreate(protoOf(HashMap)));
}
function HashMap_init_$Init$_3(original, $this) {
  HashMap_init_$Init$(InternalHashMap_init_$Create$_1(original), $this);
  return $this;
}
protoOf(HashMap).v2 = function () {
  this.o4_1.v2();
};
protoOf(HashMap).q1 = function (key) {
  return this.o4_1.q4(key);
};
protoOf(HashMap).r1 = function (value) {
  return this.o4_1.r1(value);
};
protoOf(HashMap).x3 = function () {
  return new HashMapKeys(this.o4_1);
};
protoOf(HashMap).y3 = function () {
  return new HashMapValues(this.o4_1);
};
protoOf(HashMap).t1 = function () {
  var tmp0_elvis_lhs = this.p4_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = new HashMapEntrySet(this.o4_1);
    this.p4_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(HashMap).s1 = function (key) {
  return this.o4_1.s1(key);
};
protoOf(HashMap).b4 = function (key, value) {
  return this.o4_1.b4(key, value);
};
protoOf(HashMap).c4 = function (key) {
  return this.o4_1.c4(key);
};
protoOf(HashMap).l = function () {
  return this.o4_1.l();
};
protoOf(HashMap).r4 = function (from) {
  return this.o4_1.r4(from);
};
function HashMap() {
  this.p4_1 = null;
}
function HashMapKeys(backing) {
  AbstractMutableSet.call(this);
  this.s4_1 = backing;
}
protoOf(HashMapKeys).l = function () {
  return this.s4_1.l();
};
protoOf(HashMapKeys).j = function () {
  return this.s4_1.l() === 0;
};
protoOf(HashMapKeys).r = function (element) {
  return this.s4_1.q4(element);
};
protoOf(HashMapKeys).v2 = function () {
  return this.s4_1.v2();
};
protoOf(HashMapKeys).f = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapKeys).p = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapKeys).s2 = function (element) {
  return this.s4_1.t4(element);
};
protoOf(HashMapKeys).g = function () {
  return this.s4_1.u4();
};
protoOf(HashMapKeys).t2 = function () {
  return this.s4_1.v4();
};
function HashMapValues(backing) {
  AbstractMutableCollection.call(this);
  this.w4_1 = backing;
}
protoOf(HashMapValues).l = function () {
  return this.w4_1.l();
};
protoOf(HashMapValues).j = function () {
  return this.w4_1.l() === 0;
};
protoOf(HashMapValues).x4 = function (element) {
  return this.w4_1.r1(element);
};
protoOf(HashMapValues).r = function (element) {
  if (!true)
    return false;
  return this.x4(element);
};
protoOf(HashMapValues).y4 = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapValues).f = function (element) {
  return this.y4(element);
};
protoOf(HashMapValues).z4 = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapValues).p = function (elements) {
  return this.z4(elements);
};
protoOf(HashMapValues).g = function () {
  return this.w4_1.a5();
};
protoOf(HashMapValues).b5 = function (element) {
  return this.w4_1.c5(element);
};
protoOf(HashMapValues).s2 = function (element) {
  if (!true)
    return false;
  return this.b5(element);
};
protoOf(HashMapValues).t2 = function () {
  return this.w4_1.v4();
};
function HashMapEntrySet(backing) {
  HashMapEntrySetBase.call(this, backing);
}
protoOf(HashMapEntrySet).g = function () {
  return this.e5_1.f5();
};
function HashMapEntrySetBase(backing) {
  AbstractMutableSet.call(this);
  this.e5_1 = backing;
}
protoOf(HashMapEntrySetBase).l = function () {
  return this.e5_1.l();
};
protoOf(HashMapEntrySetBase).j = function () {
  return this.e5_1.l() === 0;
};
protoOf(HashMapEntrySetBase).g5 = function (element) {
  return this.e5_1.j5(element);
};
protoOf(HashMapEntrySetBase).r = function (element) {
  if (!(!(element == null) ? isInterface(element, Entry) : false))
    return false;
  return this.g5((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).v2 = function () {
  return this.e5_1.v2();
};
protoOf(HashMapEntrySetBase).h5 = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).f = function (element) {
  return this.h5((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).p = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).i5 = function (element) {
  return this.e5_1.k5(element);
};
protoOf(HashMapEntrySetBase).s2 = function (element) {
  if (!(!(element == null) ? isInterface(element, Entry) : false))
    return false;
  return this.i5((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).m1 = function (elements) {
  return this.e5_1.l5(elements);
};
protoOf(HashMapEntrySetBase).t2 = function () {
  return this.e5_1.v4();
};
function HashMapKeysDefault$iterator$1($entryIterator) {
  this.m5_1 = $entryIterator;
}
protoOf(HashMapKeysDefault$iterator$1).h = function () {
  return this.m5_1.h();
};
protoOf(HashMapKeysDefault$iterator$1).i = function () {
  return this.m5_1.i().o1();
};
protoOf(HashMapKeysDefault$iterator$1).u2 = function () {
  return this.m5_1.u2();
};
function HashMapKeysDefault(backingMap) {
  AbstractMutableSet.call(this);
  this.n5_1 = backingMap;
}
protoOf(HashMapKeysDefault).o5 = function (element) {
  throw UnsupportedOperationException_init_$Create$_0('Add is not supported on keys');
};
protoOf(HashMapKeysDefault).f = function (element) {
  return this.o5(element);
};
protoOf(HashMapKeysDefault).v2 = function () {
  return this.n5_1.v2();
};
protoOf(HashMapKeysDefault).q4 = function (element) {
  return this.n5_1.q1(element);
};
protoOf(HashMapKeysDefault).r = function (element) {
  if (!true)
    return false;
  return this.q4(element);
};
protoOf(HashMapKeysDefault).g = function () {
  var entryIterator = this.n5_1.t1().g();
  return new HashMapKeysDefault$iterator$1(entryIterator);
};
protoOf(HashMapKeysDefault).c4 = function (element) {
  this.t2();
  if (this.n5_1.q1(element)) {
    this.n5_1.c4(element);
    return true;
  }
  return false;
};
protoOf(HashMapKeysDefault).s2 = function (element) {
  if (!true)
    return false;
  return this.c4(element);
};
protoOf(HashMapKeysDefault).l = function () {
  return this.n5_1.l();
};
protoOf(HashMapKeysDefault).t2 = function () {
  return this.n5_1.t2();
};
function HashMapValuesDefault$iterator$1($entryIterator) {
  this.p5_1 = $entryIterator;
}
protoOf(HashMapValuesDefault$iterator$1).h = function () {
  return this.p5_1.h();
};
protoOf(HashMapValuesDefault$iterator$1).i = function () {
  return this.p5_1.i().p1();
};
protoOf(HashMapValuesDefault$iterator$1).u2 = function () {
  return this.p5_1.u2();
};
function HashMapValuesDefault(backingMap) {
  AbstractMutableCollection.call(this);
  this.q5_1 = backingMap;
}
protoOf(HashMapValuesDefault).y4 = function (element) {
  throw UnsupportedOperationException_init_$Create$_0('Add is not supported on values');
};
protoOf(HashMapValuesDefault).f = function (element) {
  return this.y4(element);
};
protoOf(HashMapValuesDefault).x4 = function (element) {
  return this.q5_1.r1(element);
};
protoOf(HashMapValuesDefault).r = function (element) {
  if (!true)
    return false;
  return this.x4(element);
};
protoOf(HashMapValuesDefault).g = function () {
  var entryIterator = this.q5_1.t1().g();
  return new HashMapValuesDefault$iterator$1(entryIterator);
};
protoOf(HashMapValuesDefault).l = function () {
  return this.q5_1.l();
};
protoOf(HashMapValuesDefault).t2 = function () {
  return this.q5_1.t2();
};
function HashSet_init_$Init$(map, $this) {
  AbstractMutableSet.call($this);
  HashSet.call($this);
  $this.r5_1 = map;
  return $this;
}
function HashSet_init_$Init$_0($this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$(), $this);
  return $this;
}
function HashSet_init_$Create$() {
  return HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
}
function HashSet_init_$Init$_1(elements, $this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$_0(elements.l()), $this);
  var _iterator__ex2g4s = elements.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    $this.r5_1.b4(element, true);
  }
  return $this;
}
function HashSet_init_$Init$_2(initialCapacity, loadFactor, $this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$_2(initialCapacity, loadFactor), $this);
  return $this;
}
function HashSet_init_$Init$_3(initialCapacity, $this) {
  HashSet_init_$Init$_2(initialCapacity, 1.0, $this);
  return $this;
}
function HashSet_init_$Create$_0(initialCapacity) {
  return HashSet_init_$Init$_3(initialCapacity, objectCreate(protoOf(HashSet)));
}
protoOf(HashSet).f = function (element) {
  return this.r5_1.b4(element, true) == null;
};
protoOf(HashSet).v2 = function () {
  this.r5_1.v2();
};
protoOf(HashSet).r = function (element) {
  return this.r5_1.q4(element);
};
protoOf(HashSet).j = function () {
  return this.r5_1.l() === 0;
};
protoOf(HashSet).g = function () {
  return this.r5_1.u4();
};
protoOf(HashSet).s2 = function (element) {
  return !(this.r5_1.c4(element) == null);
};
protoOf(HashSet).l = function () {
  return this.r5_1.l();
};
function HashSet() {
}
function computeHashSize($this, capacity) {
  return takeHighestOneBit(imul_0(coerceAtLeast(capacity, 1), 3));
}
function computeShift($this, hashSize) {
  // Inline function 'kotlin.countLeadingZeroBits' call
  return clz32(hashSize) + 1 | 0;
}
function checkForComodification($this) {
  if (!($this.c6_1.z5_1 === $this.e6_1))
    throw ConcurrentModificationException_init_$Create$_0('The backing map has been modified after this entry was obtained.');
}
function InternalHashMap_init_$Init$($this) {
  InternalHashMap_init_$Init$_0(8, $this);
  return $this;
}
function InternalHashMap_init_$Create$() {
  return InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
}
function InternalHashMap_init_$Init$_0(initialCapacity, $this) {
  InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_3, initialCapacity)), 2, 0);
  return $this;
}
function InternalHashMap_init_$Create$_0(initialCapacity) {
  return InternalHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(InternalHashMap)));
}
function InternalHashMap_init_$Init$_1(original, $this) {
  InternalHashMap_init_$Init$_0(original.l(), $this);
  $this.r4(original);
  return $this;
}
function InternalHashMap_init_$Create$_1(original) {
  return InternalHashMap_init_$Init$_1(original, objectCreate(protoOf(InternalHashMap)));
}
function InternalHashMap_init_$Init$_2(initialCapacity, loadFactor, $this) {
  InternalHashMap_init_$Init$_0(initialCapacity, $this);
  // Inline function 'kotlin.require' call
  if (!(loadFactor > 0)) {
    var message = 'Non-positive load factor: ' + loadFactor;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return $this;
}
function InternalHashMap_init_$Create$_2(initialCapacity, loadFactor) {
  return InternalHashMap_init_$Init$_2(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
}
function _get_capacity__a9k9f3($this) {
  return $this.s5_1.length;
}
function _get_hashSize__tftcho($this) {
  return $this.v5_1.length;
}
function registerModification($this) {
  $this.z5_1 = $this.z5_1 + 1 | 0;
}
function ensureExtraCapacity($this, n) {
  if (shouldCompact($this, n)) {
    compact($this, true);
  } else {
    ensureCapacity($this, $this.x5_1 + n | 0);
  }
}
function shouldCompact($this, extraCapacity) {
  var spareCapacity = _get_capacity__a9k9f3($this) - $this.x5_1 | 0;
  var gaps = $this.x5_1 - $this.l() | 0;
  return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
}
function ensureCapacity($this, minCapacity) {
  if (minCapacity < 0)
    throw RuntimeException_init_$Create$_0('too many elements');
  if (minCapacity > _get_capacity__a9k9f3($this)) {
    var newSize = Companion_instance_5.f6(_get_capacity__a9k9f3($this), minCapacity);
    $this.s5_1 = copyOfUninitializedElements($this.s5_1, newSize);
    var tmp = $this;
    var tmp0_safe_receiver = $this.t5_1;
    tmp.t5_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
    $this.u5_1 = copyOf($this.u5_1, newSize);
    var newHashSize = computeHashSize(Companion_instance_3, newSize);
    if (newHashSize > _get_hashSize__tftcho($this)) {
      rehash($this, newHashSize);
    }
  }
}
function allocateValuesArray($this) {
  var curValuesArray = $this.t5_1;
  if (!(curValuesArray == null))
    return curValuesArray;
  var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
  $this.t5_1 = newValuesArray;
  return newValuesArray;
}
function hash($this, key) {
  return key == null ? 0 : imul_0(hashCode_0(key), -1640531527) >>> $this.y5_1 | 0;
}
function compact($this, updateHashArray) {
  var i = 0;
  var j = 0;
  var valuesArray = $this.t5_1;
  while (i < $this.x5_1) {
    var hash = $this.u5_1[i];
    if (hash >= 0) {
      $this.s5_1[j] = $this.s5_1[i];
      if (!(valuesArray == null)) {
        valuesArray[j] = valuesArray[i];
      }
      if (updateHashArray) {
        $this.u5_1[j] = hash;
        $this.v5_1[hash] = j + 1 | 0;
      }
      j = j + 1 | 0;
    }
    i = i + 1 | 0;
  }
  resetRange($this.s5_1, j, $this.x5_1);
  if (valuesArray == null)
    null;
  else {
    resetRange(valuesArray, j, $this.x5_1);
  }
  $this.x5_1 = j;
}
function rehash($this, newHashSize) {
  registerModification($this);
  if ($this.x5_1 > $this.a6_1) {
    compact($this, false);
  }
  $this.v5_1 = new Int32Array(newHashSize);
  $this.y5_1 = computeShift(Companion_instance_3, newHashSize);
  var i = 0;
  while (i < $this.x5_1) {
    var _unary__edvuaz = i;
    i = _unary__edvuaz + 1 | 0;
    if (!putRehash($this, _unary__edvuaz)) {
      throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
    }
  }
}
function putRehash($this, i) {
  var hash_0 = hash($this, $this.s5_1[i]);
  var probesLeft = $this.w5_1;
  while (true) {
    var index = $this.v5_1[hash_0];
    if (index === 0) {
      $this.v5_1[hash_0] = i + 1 | 0;
      $this.u5_1[i] = hash_0;
      return true;
    }
    probesLeft = probesLeft - 1 | 0;
    if (probesLeft < 0)
      return false;
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
  }
}
function findKey($this, key) {
  var hash_0 = hash($this, key);
  var probesLeft = $this.w5_1;
  while (true) {
    var index = $this.v5_1[hash_0];
    if (index === 0)
      return -1;
    if (equals($this.s5_1[index - 1 | 0], key))
      return index - 1 | 0;
    probesLeft = probesLeft - 1 | 0;
    if (probesLeft < 0)
      return -1;
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
  }
}
function findValue($this, value) {
  var i = $this.x5_1;
  $l$loop: while (true) {
    i = i - 1 | 0;
    if (!(i >= 0)) {
      break $l$loop;
    }
    if ($this.u5_1[i] >= 0 && equals(ensureNotNull($this.t5_1)[i], value))
      return i;
  }
  return -1;
}
function addKey($this, key) {
  $this.v4();
  retry: while (true) {
    var hash_0 = hash($this, key);
    var tentativeMaxProbeDistance = coerceAtMost(imul_0($this.w5_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
    var probeDistance = 0;
    while (true) {
      var index = $this.v5_1[hash_0];
      if (index === 0) {
        if ($this.x5_1 >= _get_capacity__a9k9f3($this)) {
          ensureExtraCapacity($this, 1);
          continue retry;
        }
        var _unary__edvuaz = $this.x5_1;
        $this.x5_1 = _unary__edvuaz + 1 | 0;
        var putIndex = _unary__edvuaz;
        $this.s5_1[putIndex] = key;
        $this.u5_1[putIndex] = hash_0;
        $this.v5_1[hash_0] = putIndex + 1 | 0;
        $this.a6_1 = $this.a6_1 + 1 | 0;
        registerModification($this);
        if (probeDistance > $this.w5_1)
          $this.w5_1 = probeDistance;
        return putIndex;
      }
      if (equals($this.s5_1[index - 1 | 0], key)) {
        return -index | 0;
      }
      probeDistance = probeDistance + 1 | 0;
      if (probeDistance > tentativeMaxProbeDistance) {
        rehash($this, imul_0(_get_hashSize__tftcho($this), 2));
        continue retry;
      }
      var _unary__edvuaz_0 = hash_0;
      hash_0 = _unary__edvuaz_0 - 1 | 0;
      if (_unary__edvuaz_0 === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
}
function removeEntryAt($this, index) {
  resetAt($this.s5_1, index);
  var tmp0_safe_receiver = $this.t5_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    resetAt(tmp0_safe_receiver, index);
  }
  removeHashAt($this, $this.u5_1[index]);
  $this.u5_1[index] = -1;
  $this.a6_1 = $this.a6_1 - 1 | 0;
  registerModification($this);
}
function removeHashAt($this, removedHash) {
  var hash_0 = removedHash;
  var hole = removedHash;
  var probeDistance = 0;
  while (true) {
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    var index = $this.v5_1[hash_0];
    probeDistance = probeDistance + 1 | 0;
    if (probeDistance > $this.w5_1) {
      $this.v5_1[hole] = 0;
      return Unit_instance;
    }
    if (index === 0) {
      $this.v5_1[hole] = 0;
      return Unit_instance;
    }
    var otherHash = hash($this, $this.s5_1[index - 1 | 0]);
    if (((otherHash - hash_0 | 0) & (_get_hashSize__tftcho($this) - 1 | 0)) >= probeDistance) {
      $this.v5_1[hole] = index;
      $this.u5_1[index - 1 | 0] = hole;
      hole = hash_0;
      probeDistance = 0;
    }
  }
}
function contentEquals_0($this, other) {
  return $this.a6_1 === other.l() && $this.l5(other.t1());
}
function putEntry($this, entry) {
  var index = addKey($this, entry.o1());
  var valuesArray = allocateValuesArray($this);
  if (index >= 0) {
    valuesArray[index] = entry.p1();
    return true;
  }
  var oldValue = valuesArray[(-index | 0) - 1 | 0];
  if (!equals(entry.p1(), oldValue)) {
    valuesArray[(-index | 0) - 1 | 0] = entry.p1();
    return true;
  }
  return false;
}
function putAllEntries($this, from) {
  if (from.j())
    return false;
  ensureExtraCapacity($this, from.l());
  var it = from.g();
  var updated = false;
  while (it.h()) {
    if (putEntry($this, it.i()))
      updated = true;
  }
  return updated;
}
function Companion_3() {
  this.g6_1 = -1640531527;
  this.h6_1 = 8;
  this.i6_1 = 2;
  this.j6_1 = -1;
}
var Companion_instance_3;
function Companion_getInstance_3() {
  return Companion_instance_3;
}
function Itr(map) {
  this.k6_1 = map;
  this.l6_1 = 0;
  this.m6_1 = -1;
  this.n6_1 = this.k6_1.z5_1;
  this.o6();
}
protoOf(Itr).o6 = function () {
  while (this.l6_1 < this.k6_1.x5_1 && this.k6_1.u5_1[this.l6_1] < 0) {
    this.l6_1 = this.l6_1 + 1 | 0;
  }
};
protoOf(Itr).h = function () {
  return this.l6_1 < this.k6_1.x5_1;
};
protoOf(Itr).u2 = function () {
  this.p6();
  // Inline function 'kotlin.check' call
  if (!!(this.m6_1 === -1)) {
    var message = 'Call next() before removing element from the iterator.';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  this.k6_1.v4();
  removeEntryAt(this.k6_1, this.m6_1);
  this.m6_1 = -1;
  this.n6_1 = this.k6_1.z5_1;
};
protoOf(Itr).p6 = function () {
  if (!(this.k6_1.z5_1 === this.n6_1))
    throw ConcurrentModificationException_init_$Create$();
};
function KeysItr(map) {
  Itr.call(this, map);
}
protoOf(KeysItr).i = function () {
  this.p6();
  if (this.l6_1 >= this.k6_1.x5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.l6_1;
  this.l6_1 = _unary__edvuaz + 1 | 0;
  tmp.m6_1 = _unary__edvuaz;
  var result = this.k6_1.s5_1[this.m6_1];
  this.o6();
  return result;
};
function ValuesItr(map) {
  Itr.call(this, map);
}
protoOf(ValuesItr).i = function () {
  this.p6();
  if (this.l6_1 >= this.k6_1.x5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.l6_1;
  this.l6_1 = _unary__edvuaz + 1 | 0;
  tmp.m6_1 = _unary__edvuaz;
  var result = ensureNotNull(this.k6_1.t5_1)[this.m6_1];
  this.o6();
  return result;
};
function EntriesItr(map) {
  Itr.call(this, map);
}
protoOf(EntriesItr).i = function () {
  this.p6();
  if (this.l6_1 >= this.k6_1.x5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.l6_1;
  this.l6_1 = _unary__edvuaz + 1 | 0;
  tmp.m6_1 = _unary__edvuaz;
  var result = new EntryRef(this.k6_1, this.m6_1);
  this.o6();
  return result;
};
protoOf(EntriesItr).c7 = function () {
  if (this.l6_1 >= this.k6_1.x5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.l6_1;
  this.l6_1 = _unary__edvuaz + 1 | 0;
  tmp.m6_1 = _unary__edvuaz;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver = this.k6_1.s5_1[this.m6_1];
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
  var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver_0 = ensureNotNull(this.k6_1.t5_1)[this.m6_1];
  var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
  var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  this.o6();
  return result;
};
protoOf(EntriesItr).d7 = function (sb) {
  if (this.l6_1 >= this.k6_1.x5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.l6_1;
  this.l6_1 = _unary__edvuaz + 1 | 0;
  tmp.m6_1 = _unary__edvuaz;
  var key = this.k6_1.s5_1[this.m6_1];
  if (equals(key, this.k6_1))
    sb.f7('(this Map)');
  else
    sb.e7(key);
  sb.g7(_Char___init__impl__6a9atx(61));
  var value = ensureNotNull(this.k6_1.t5_1)[this.m6_1];
  if (equals(value, this.k6_1))
    sb.f7('(this Map)');
  else
    sb.e7(value);
  this.o6();
};
function EntryRef(map, index) {
  this.c6_1 = map;
  this.d6_1 = index;
  this.e6_1 = this.c6_1.z5_1;
}
protoOf(EntryRef).o1 = function () {
  checkForComodification(this);
  return this.c6_1.s5_1[this.d6_1];
};
protoOf(EntryRef).p1 = function () {
  checkForComodification(this);
  return ensureNotNull(this.c6_1.t5_1)[this.d6_1];
};
protoOf(EntryRef).equals = function (other) {
  var tmp;
  var tmp_0;
  if (!(other == null) ? isInterface(other, Entry) : false) {
    tmp_0 = equals(other.o1(), this.o1());
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = equals(other.p1(), this.p1());
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EntryRef).hashCode = function () {
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver = this.o1();
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
  var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver_0 = this.p1();
  var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
  return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
};
protoOf(EntryRef).toString = function () {
  return toString_0(this.o1()) + '=' + toString_0(this.p1());
};
function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
  this.s5_1 = keysArray;
  this.t5_1 = valuesArray;
  this.u5_1 = presenceArray;
  this.v5_1 = hashArray;
  this.w5_1 = maxProbeDistance;
  this.x5_1 = length;
  this.y5_1 = computeShift(Companion_instance_3, _get_hashSize__tftcho(this));
  this.z5_1 = 0;
  this.a6_1 = 0;
  this.b6_1 = false;
}
protoOf(InternalHashMap).l = function () {
  return this.a6_1;
};
protoOf(InternalHashMap).r1 = function (value) {
  return findValue(this, value) >= 0;
};
protoOf(InternalHashMap).s1 = function (key) {
  var index = findKey(this, key);
  if (index < 0)
    return null;
  return ensureNotNull(this.t5_1)[index];
};
protoOf(InternalHashMap).q4 = function (key) {
  return findKey(this, key) >= 0;
};
protoOf(InternalHashMap).b4 = function (key, value) {
  var index = addKey(this, key);
  var valuesArray = allocateValuesArray(this);
  if (index < 0) {
    var oldValue = valuesArray[(-index | 0) - 1 | 0];
    valuesArray[(-index | 0) - 1 | 0] = value;
    return oldValue;
  } else {
    valuesArray[index] = value;
    return null;
  }
};
protoOf(InternalHashMap).r4 = function (from) {
  this.v4();
  putAllEntries(this, from.t1());
};
protoOf(InternalHashMap).c4 = function (key) {
  this.v4();
  var index = findKey(this, key);
  if (index < 0)
    return null;
  var oldValue = ensureNotNull(this.t5_1)[index];
  removeEntryAt(this, index);
  return oldValue;
};
protoOf(InternalHashMap).v2 = function () {
  this.v4();
  var inductionVariable = 0;
  var last = this.x5_1 - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var hash = this.u5_1[i];
      if (hash >= 0) {
        this.v5_1[hash] = 0;
        this.u5_1[i] = -1;
      }
    }
     while (!(i === last));
  resetRange(this.s5_1, 0, this.x5_1);
  var tmp0_safe_receiver = this.t5_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    resetRange(tmp0_safe_receiver, 0, this.x5_1);
  }
  this.a6_1 = 0;
  this.x5_1 = 0;
  registerModification(this);
};
protoOf(InternalHashMap).equals = function (other) {
  var tmp;
  if (other === this) {
    tmp = true;
  } else {
    var tmp_0;
    if (!(other == null) ? isInterface(other, KtMap) : false) {
      tmp_0 = contentEquals_0(this, other);
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  }
  return tmp;
};
protoOf(InternalHashMap).hashCode = function () {
  var result = 0;
  var it = this.f5();
  while (it.h()) {
    result = result + it.c7() | 0;
  }
  return result;
};
protoOf(InternalHashMap).toString = function () {
  var sb = StringBuilder_init_$Create$(2 + imul_0(this.a6_1, 3) | 0);
  sb.f7('{');
  var i = 0;
  var it = this.f5();
  while (it.h()) {
    if (i > 0) {
      sb.f7(', ');
    }
    it.d7(sb);
    i = i + 1 | 0;
  }
  sb.f7('}');
  return sb.toString();
};
protoOf(InternalHashMap).v4 = function () {
  if (this.b6_1)
    throw UnsupportedOperationException_init_$Create$();
};
protoOf(InternalHashMap).t4 = function (key) {
  this.v4();
  var index = findKey(this, key);
  if (index < 0)
    return false;
  removeEntryAt(this, index);
  return true;
};
protoOf(InternalHashMap).j5 = function (entry) {
  var index = findKey(this, entry.o1());
  if (index < 0)
    return false;
  return equals(ensureNotNull(this.t5_1)[index], entry.p1());
};
protoOf(InternalHashMap).h7 = function (entry) {
  return this.j5(isInterface(entry, Entry) ? entry : THROW_CCE());
};
protoOf(InternalHashMap).k5 = function (entry) {
  this.v4();
  var index = findKey(this, entry.o1());
  if (index < 0)
    return false;
  if (!equals(ensureNotNull(this.t5_1)[index], entry.p1()))
    return false;
  removeEntryAt(this, index);
  return true;
};
protoOf(InternalHashMap).c5 = function (value) {
  this.v4();
  var index = findValue(this, value);
  if (index < 0)
    return false;
  removeEntryAt(this, index);
  return true;
};
protoOf(InternalHashMap).u4 = function () {
  return new KeysItr(this);
};
protoOf(InternalHashMap).a5 = function () {
  return new ValuesItr(this);
};
protoOf(InternalHashMap).f5 = function () {
  return new EntriesItr(this);
};
function InternalMap() {
}
function LinkedHashMap_init_$Init$($this) {
  HashMap_init_$Init$_0($this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$() {
  return LinkedHashMap_init_$Init$(objectCreate(protoOf(LinkedHashMap)));
}
function LinkedHashMap_init_$Init$_0(initialCapacity, $this) {
  HashMap_init_$Init$_2(initialCapacity, $this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$_0(initialCapacity) {
  return LinkedHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(LinkedHashMap)));
}
function LinkedHashMap_init_$Init$_1(original, $this) {
  HashMap_init_$Init$_3(original, $this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$_1(original) {
  return LinkedHashMap_init_$Init$_1(original, objectCreate(protoOf(LinkedHashMap)));
}
protoOf(LinkedHashMap).t2 = function () {
  return this.o4_1.v4();
};
function LinkedHashMap() {
}
function LinkedHashSet_init_$Init$($this) {
  HashSet_init_$Init$_0($this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Create$() {
  return LinkedHashSet_init_$Init$(objectCreate(protoOf(LinkedHashSet)));
}
function LinkedHashSet_init_$Init$_0(elements, $this) {
  HashSet_init_$Init$_1(elements, $this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Create$_0(elements) {
  return LinkedHashSet_init_$Init$_0(elements, objectCreate(protoOf(LinkedHashSet)));
}
function LinkedHashSet_init_$Init$_1(initialCapacity, loadFactor, $this) {
  HashSet_init_$Init$_2(initialCapacity, loadFactor, $this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Init$_2(initialCapacity, $this) {
  LinkedHashSet_init_$Init$_1(initialCapacity, 1.0, $this);
  return $this;
}
function LinkedHashSet_init_$Create$_1(initialCapacity) {
  return LinkedHashSet_init_$Init$_2(initialCapacity, objectCreate(protoOf(LinkedHashSet)));
}
protoOf(LinkedHashSet).t2 = function () {
  return this.r5_1.v4();
};
function LinkedHashSet() {
}
function RandomAccess() {
}
function UnsupportedOperationException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  UnsupportedOperationException.call($this);
  return $this;
}
function UnsupportedOperationException_init_$Create$() {
  var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
  captureStack(tmp, UnsupportedOperationException_init_$Create$);
  return tmp;
}
function UnsupportedOperationException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  UnsupportedOperationException.call($this);
  return $this;
}
function UnsupportedOperationException_init_$Create$_0(message) {
  var tmp = UnsupportedOperationException_init_$Init$_0(message, objectCreate(protoOf(UnsupportedOperationException)));
  captureStack(tmp, UnsupportedOperationException_init_$Create$_0);
  return tmp;
}
function UnsupportedOperationException() {
  captureStack(this, UnsupportedOperationException);
}
function IllegalArgumentException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IllegalArgumentException.call($this);
  return $this;
}
function IllegalArgumentException_init_$Create$() {
  var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
  captureStack(tmp, IllegalArgumentException_init_$Create$);
  return tmp;
}
function IllegalArgumentException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IllegalArgumentException.call($this);
  return $this;
}
function IllegalArgumentException_init_$Create$_0(message) {
  var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
  captureStack(tmp, IllegalArgumentException_init_$Create$_0);
  return tmp;
}
function IllegalArgumentException() {
  captureStack(this, IllegalArgumentException);
}
function RuntimeException_init_$Init$($this) {
  Exception_init_$Init$($this);
  RuntimeException.call($this);
  return $this;
}
function RuntimeException_init_$Create$() {
  var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
  captureStack(tmp, RuntimeException_init_$Create$);
  return tmp;
}
function RuntimeException_init_$Init$_0(message, $this) {
  Exception_init_$Init$_0(message, $this);
  RuntimeException.call($this);
  return $this;
}
function RuntimeException_init_$Create$_0(message) {
  var tmp = RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
  captureStack(tmp, RuntimeException_init_$Create$_0);
  return tmp;
}
function RuntimeException() {
  captureStack(this, RuntimeException);
}
function Exception_init_$Init$($this) {
  extendThrowable($this);
  Exception.call($this);
  return $this;
}
function Exception_init_$Create$() {
  var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
  captureStack(tmp, Exception_init_$Create$);
  return tmp;
}
function Exception_init_$Init$_0(message, $this) {
  extendThrowable($this, message);
  Exception.call($this);
  return $this;
}
function Exception_init_$Create$_0(message) {
  var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
  captureStack(tmp, Exception_init_$Create$_0);
  return tmp;
}
function Exception() {
  captureStack(this, Exception);
}
function NoSuchElementException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NoSuchElementException.call($this);
  return $this;
}
function NoSuchElementException_init_$Create$() {
  var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
  captureStack(tmp, NoSuchElementException_init_$Create$);
  return tmp;
}
function NoSuchElementException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  NoSuchElementException.call($this);
  return $this;
}
function NoSuchElementException_init_$Create$_0(message) {
  var tmp = NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
  captureStack(tmp, NoSuchElementException_init_$Create$_0);
  return tmp;
}
function NoSuchElementException() {
  captureStack(this, NoSuchElementException);
}
function IndexOutOfBoundsException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IndexOutOfBoundsException.call($this);
  return $this;
}
function IndexOutOfBoundsException_init_$Create$() {
  var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
  captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
  return tmp;
}
function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IndexOutOfBoundsException.call($this);
  return $this;
}
function IndexOutOfBoundsException_init_$Create$_0(message) {
  var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
  captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
  return tmp;
}
function IndexOutOfBoundsException() {
  captureStack(this, IndexOutOfBoundsException);
}
function IllegalStateException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IllegalStateException.call($this);
  return $this;
}
function IllegalStateException_init_$Create$() {
  var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
  captureStack(tmp, IllegalStateException_init_$Create$);
  return tmp;
}
function IllegalStateException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IllegalStateException.call($this);
  return $this;
}
function IllegalStateException_init_$Create$_0(message) {
  var tmp = IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
  captureStack(tmp, IllegalStateException_init_$Create$_0);
  return tmp;
}
function IllegalStateException() {
  captureStack(this, IllegalStateException);
}
function ConcurrentModificationException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ConcurrentModificationException.call($this);
  return $this;
}
function ConcurrentModificationException_init_$Create$() {
  var tmp = ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
  captureStack(tmp, ConcurrentModificationException_init_$Create$);
  return tmp;
}
function ConcurrentModificationException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  ConcurrentModificationException.call($this);
  return $this;
}
function ConcurrentModificationException_init_$Create$_0(message) {
  var tmp = ConcurrentModificationException_init_$Init$_0(message, objectCreate(protoOf(ConcurrentModificationException)));
  captureStack(tmp, ConcurrentModificationException_init_$Create$_0);
  return tmp;
}
function ConcurrentModificationException() {
  captureStack(this, ConcurrentModificationException);
}
function ArithmeticException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ArithmeticException.call($this);
  return $this;
}
function ArithmeticException_init_$Create$() {
  var tmp = ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
  captureStack(tmp, ArithmeticException_init_$Create$);
  return tmp;
}
function ArithmeticException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  ArithmeticException.call($this);
  return $this;
}
function ArithmeticException_init_$Create$_0(message) {
  var tmp = ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
  captureStack(tmp, ArithmeticException_init_$Create$_0);
  return tmp;
}
function ArithmeticException() {
  captureStack(this, ArithmeticException);
}
function UninitializedPropertyAccessException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  UninitializedPropertyAccessException.call($this);
  return $this;
}
function UninitializedPropertyAccessException_init_$Create$() {
  var tmp = UninitializedPropertyAccessException_init_$Init$(objectCreate(protoOf(UninitializedPropertyAccessException)));
  captureStack(tmp, UninitializedPropertyAccessException_init_$Create$);
  return tmp;
}
function UninitializedPropertyAccessException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  UninitializedPropertyAccessException.call($this);
  return $this;
}
function UninitializedPropertyAccessException_init_$Create$_0(message) {
  var tmp = UninitializedPropertyAccessException_init_$Init$_0(message, objectCreate(protoOf(UninitializedPropertyAccessException)));
  captureStack(tmp, UninitializedPropertyAccessException_init_$Create$_0);
  return tmp;
}
function UninitializedPropertyAccessException() {
  captureStack(this, UninitializedPropertyAccessException);
}
function NoWhenBranchMatchedException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NoWhenBranchMatchedException.call($this);
  return $this;
}
function NoWhenBranchMatchedException_init_$Create$() {
  var tmp = NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
  captureStack(tmp, NoWhenBranchMatchedException_init_$Create$);
  return tmp;
}
function NoWhenBranchMatchedException() {
  captureStack(this, NoWhenBranchMatchedException);
}
function NullPointerException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NullPointerException.call($this);
  return $this;
}
function NullPointerException_init_$Create$() {
  var tmp = NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
  captureStack(tmp, NullPointerException_init_$Create$);
  return tmp;
}
function NullPointerException() {
  captureStack(this, NullPointerException);
}
function ClassCastException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ClassCastException.call($this);
  return $this;
}
function ClassCastException_init_$Create$() {
  var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
  captureStack(tmp, ClassCastException_init_$Create$);
  return tmp;
}
function ClassCastException() {
  captureStack(this, ClassCastException);
}
function fillFrom(src, dst) {
  var srcLen = src.length;
  var dstLen = dst.length;
  var index = 0;
  // Inline function 'kotlin.js.unsafeCast' call
  var arr = dst;
  while (index < srcLen && index < dstLen) {
    var tmp = index;
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    arr[tmp] = src[_unary__edvuaz];
  }
  return dst;
}
function arrayCopyResize(source, newSize, defaultValue) {
  // Inline function 'kotlin.js.unsafeCast' call
  var result = source.slice(0, newSize);
  // Inline function 'kotlin.copyArrayType' call
  if (source.$type$ !== undefined) {
    result.$type$ = source.$type$;
  }
  var index = source.length;
  if (newSize > index) {
    // Inline function 'kotlin.js.asDynamic' call
    result.length = newSize;
    while (index < newSize) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      result[_unary__edvuaz] = defaultValue;
    }
  }
  return result;
}
function lazy(initializer) {
  return new UnsafeLazyImpl(initializer);
}
function abs_0(n) {
  return n < 0 ? -n | 0 : n;
}
function nextDown(_this__u8e3s4) {
  var tmp;
  if (isNaN_0(_this__u8e3s4) || _this__u8e3s4 === -Infinity) {
    tmp = _this__u8e3s4;
  } else if (_this__u8e3s4 === 0.0) {
    tmp = -4.9E-324;
  } else {
    var tmp0 = toRawBits(_this__u8e3s4);
    // Inline function 'kotlin.Long.plus' call
    var other = _this__u8e3s4 > 0 ? -1 : 1;
    // Inline function 'kotlin.fromBits' call
    var bits = add(tmp0, fromInt(other));
    tmp = doubleFromBits(bits);
  }
  return tmp;
}
function get_INV_2_26() {
  _init_properties_PlatformRandom_kt__6kjv62();
  return INV_2_26;
}
var INV_2_26;
function get_INV_2_53() {
  _init_properties_PlatformRandom_kt__6kjv62();
  return INV_2_53;
}
var INV_2_53;
function doubleFromParts(hi26, low27) {
  _init_properties_PlatformRandom_kt__6kjv62();
  return hi26 * get_INV_2_26() + low27 * get_INV_2_53();
}
function defaultPlatformRandom() {
  _init_properties_PlatformRandom_kt__6kjv62();
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp$ret$0 = Math.random() * Math.pow(2, 32) | 0;
  return Random_0(tmp$ret$0);
}
var properties_initialized_PlatformRandom_kt_uibhw8;
function _init_properties_PlatformRandom_kt__6kjv62() {
  if (!properties_initialized_PlatformRandom_kt_uibhw8) {
    properties_initialized_PlatformRandom_kt_uibhw8 = true;
    // Inline function 'kotlin.math.pow' call
    INV_2_26 = Math.pow(2.0, -26);
    // Inline function 'kotlin.math.pow' call
    INV_2_53 = Math.pow(2.0, -53);
  }
}
function PrimitiveKClassImpl(jClass, simpleName, isInstanceFunction) {
  KClassImpl.call(this);
  this.r7_1 = jClass;
  this.s7_1 = simpleName;
  this.t7_1 = isInstanceFunction;
}
protoOf(PrimitiveKClassImpl).u7 = function () {
  return this.r7_1;
};
protoOf(PrimitiveKClassImpl).v7 = function () {
  return this.s7_1;
};
function KClassImpl() {
}
protoOf(KClassImpl).equals = function (other) {
  var tmp;
  if (other instanceof NothingKClassImpl) {
    tmp = false;
  } else {
    if (other instanceof KClassImpl) {
      tmp = (equals(this.u7(), other.u7()) && this.v7() == other.v7());
    } else {
      tmp = false;
    }
  }
  return tmp;
};
protoOf(KClassImpl).hashCode = function () {
  var tmp0_safe_receiver = this.v7();
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : getStringHashCode(tmp0_safe_receiver);
  return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
};
protoOf(KClassImpl).toString = function () {
  return 'class ' + this.v7();
};
function NothingKClassImpl() {
}
function KProperty1() {
}
function ConstrainedOnceSequence(sequence) {
  this.w7_1 = sequence;
}
protoOf(ConstrainedOnceSequence).g = function () {
  var tmp0_elvis_lhs = this.w7_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    throw IllegalStateException_init_$Create$_0('This sequence can be consumed only once.');
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var sequence = tmp;
  this.w7_1 = null;
  return sequence.g();
};
function CharacterCodingException_init_$Init$($this) {
  CharacterCodingException.call($this, null);
  return $this;
}
function CharacterCodingException_init_$Create$() {
  var tmp = CharacterCodingException_init_$Init$(objectCreate(protoOf(CharacterCodingException)));
  captureStack(tmp, CharacterCodingException_init_$Create$);
  return tmp;
}
function CharacterCodingException(message) {
  Exception_init_$Init$_0(message, this);
  captureStack(this, CharacterCodingException);
}
function StringBuilder_init_$Init$(capacity, $this) {
  StringBuilder_init_$Init$_1($this);
  return $this;
}
function StringBuilder_init_$Create$(capacity) {
  return StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
}
function StringBuilder_init_$Init$_0(content, $this) {
  StringBuilder.call($this, toString_1(content));
  return $this;
}
function StringBuilder_init_$Create$_0(content) {
  return StringBuilder_init_$Init$_0(content, objectCreate(protoOf(StringBuilder)));
}
function StringBuilder_init_$Init$_1($this) {
  StringBuilder.call($this, '');
  return $this;
}
function StringBuilder_init_$Create$_1() {
  return StringBuilder_init_$Init$_1(objectCreate(protoOf(StringBuilder)));
}
function StringBuilder(content) {
  this.y_1 = content;
}
protoOf(StringBuilder).a = function () {
  // Inline function 'kotlin.js.asDynamic' call
  return this.y_1.length;
};
protoOf(StringBuilder).b = function (index) {
  // Inline function 'kotlin.text.getOrElse' call
  var this_0 = this.y_1;
  var tmp;
  if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
    tmp = charSequenceGet(this_0, index);
  } else {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
  }
  return tmp;
};
protoOf(StringBuilder).c = function (startIndex, endIndex) {
  return substring(this.y_1, startIndex, endIndex);
};
protoOf(StringBuilder).g7 = function (value) {
  this.y_1 = this.y_1 + toString(value);
  return this;
};
protoOf(StringBuilder).e = function (value) {
  this.y_1 = this.y_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).z = function () {
  var reversed = '';
  var index = this.y_1.length - 1 | 0;
  while (index >= 0) {
    var tmp = this.y_1;
    var _unary__edvuaz = index;
    index = _unary__edvuaz - 1 | 0;
    var low = charCodeAt(tmp, _unary__edvuaz);
    if (isLowSurrogate(low) && index >= 0) {
      var tmp_0 = this.y_1;
      var _unary__edvuaz_0 = index;
      index = _unary__edvuaz_0 - 1 | 0;
      var high = charCodeAt(tmp_0, _unary__edvuaz_0);
      if (isHighSurrogate(high)) {
        reversed = reversed + new Char(high) + toString(low);
      } else {
        reversed = reversed + new Char(low) + toString(high);
      }
    } else {
      reversed = reversed + toString(low);
    }
  }
  this.y_1 = reversed;
  return this;
};
protoOf(StringBuilder).e7 = function (value) {
  this.y_1 = this.y_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).f7 = function (value) {
  var tmp = this;
  var tmp_0 = this.y_1;
  tmp.y_1 = tmp_0 + (value == null ? 'null' : value);
  return this;
};
protoOf(StringBuilder).toString = function () {
  return this.y_1;
};
function uppercaseChar(_this__u8e3s4) {
  // Inline function 'kotlin.text.uppercase' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  var uppercase = toString(_this__u8e3s4).toUpperCase();
  return uppercase.length > 1 ? _this__u8e3s4 : charCodeAt(uppercase, 0);
}
function isLowSurrogate(_this__u8e3s4) {
  return _Char___init__impl__6a9atx(56320) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(57343) : false;
}
function isHighSurrogate(_this__u8e3s4) {
  return _Char___init__impl__6a9atx(55296) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(56319) : false;
}
function isDigit(_this__u8e3s4) {
  if (_Char___init__impl__6a9atx(48) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(57) : false) {
    return true;
  }
  if (Char__compareTo_impl_ypi4mb(_this__u8e3s4, _Char___init__impl__6a9atx(128)) < 0) {
    return false;
  }
  return isDigitImpl(_this__u8e3s4);
}
function isWhitespace(_this__u8e3s4) {
  return isWhitespaceImpl(_this__u8e3s4);
}
function isLetterOrDigit(_this__u8e3s4) {
  if ((_Char___init__impl__6a9atx(97) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(122) : false) || (_Char___init__impl__6a9atx(65) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(90) : false) || (_Char___init__impl__6a9atx(48) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(57) : false)) {
    return true;
  }
  if (Char__compareTo_impl_ypi4mb(_this__u8e3s4, _Char___init__impl__6a9atx(128)) < 0) {
    return false;
  }
  return isDigitImpl(_this__u8e3s4) || isLetterImpl(_this__u8e3s4);
}
function checkRadix(radix) {
  if (!(2 <= radix ? radix <= 36 : false)) {
    throw IllegalArgumentException_init_$Create$_0('radix ' + radix + ' was not in valid range 2..36');
  }
  return radix;
}
function digitOf(char, radix) {
  // Inline function 'kotlin.let' call
  var it = Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(48)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(57)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(48)) : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(90)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(97)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(122)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(97)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(128)) < 0 ? -1 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65313)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65338)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65313)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65345)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65370)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65345)) + 10 | 0 : digitToIntImpl(char);
  return it >= radix ? -1 : it;
}
function Companion_4() {
  Companion_instance_4 = this;
  this.x7_1 = new RegExp('[\\\\^$*+?.()|[\\]{}]', 'g');
  this.y7_1 = new RegExp('[\\\\$]', 'g');
  this.z7_1 = new RegExp('\\$', 'g');
}
protoOf(Companion_4).a8 = function (literal) {
  // Inline function 'kotlin.text.nativeReplace' call
  var pattern = this.x7_1;
  // Inline function 'kotlin.js.asDynamic' call
  return literal.replace(pattern, '\\$&');
};
var Companion_instance_4;
function Companion_getInstance_4() {
  if (Companion_instance_4 == null)
    new Companion_4();
  return Companion_instance_4;
}
var STRING_CASE_INSENSITIVE_ORDER;
function substring(_this__u8e3s4, startIndex, endIndex) {
  _init_properties_stringJs_kt__bg7zye();
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.substring(startIndex, endIndex);
}
function substring_0(_this__u8e3s4, startIndex) {
  _init_properties_stringJs_kt__bg7zye();
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.substring(startIndex);
}
function compareTo_0(_this__u8e3s4, other, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  _init_properties_stringJs_kt__bg7zye();
  if (ignoreCase) {
    var n1 = _this__u8e3s4.length;
    var n2 = other.length;
    // Inline function 'kotlin.comparisons.minOf' call
    var min = Math.min(n1, n2);
    if (min === 0)
      return n1 - n2 | 0;
    var inductionVariable = 0;
    if (inductionVariable < min)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var thisChar = charCodeAt(_this__u8e3s4, index);
        var otherChar = charCodeAt(other, index);
        if (!(thisChar === otherChar)) {
          thisChar = uppercaseChar(thisChar);
          otherChar = uppercaseChar(otherChar);
          if (!(thisChar === otherChar)) {
            // Inline function 'kotlin.text.lowercaseChar' call
            // Inline function 'kotlin.text.lowercase' call
            var this_0 = thisChar;
            // Inline function 'kotlin.js.asDynamic' call
            // Inline function 'kotlin.js.unsafeCast' call
            var tmp$ret$2 = toString(this_0).toLowerCase();
            thisChar = charCodeAt(tmp$ret$2, 0);
            // Inline function 'kotlin.text.lowercaseChar' call
            // Inline function 'kotlin.text.lowercase' call
            var this_1 = otherChar;
            // Inline function 'kotlin.js.asDynamic' call
            // Inline function 'kotlin.js.unsafeCast' call
            var tmp$ret$6 = toString(this_1).toLowerCase();
            otherChar = charCodeAt(tmp$ret$6, 0);
            if (!(thisChar === otherChar)) {
              return Char__compareTo_impl_ypi4mb(thisChar, otherChar);
            }
          }
        }
      }
       while (inductionVariable < min);
    return n1 - n2 | 0;
  } else {
    return compareTo(_this__u8e3s4, other);
  }
}
function encodeToByteArray(_this__u8e3s4) {
  _init_properties_stringJs_kt__bg7zye();
  return encodeUtf8(_this__u8e3s4, 0, _this__u8e3s4.length, false);
}
function decodeToString(_this__u8e3s4) {
  _init_properties_stringJs_kt__bg7zye();
  return decodeUtf8(_this__u8e3s4, 0, _this__u8e3s4.length, false);
}
function sam$kotlin_Comparator$0(function_0) {
  this.b8_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0).c8 = function (a, b) {
  return this.b8_1(a, b);
};
protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
  return this.c8(a, b);
};
protoOf(sam$kotlin_Comparator$0).e2 = function () {
  return this.b8_1;
};
protoOf(sam$kotlin_Comparator$0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.e2(), other.e2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0).hashCode = function () {
  return hashCode_0(this.e2());
};
function STRING_CASE_INSENSITIVE_ORDER$lambda(a, b) {
  _init_properties_stringJs_kt__bg7zye();
  return compareTo_0(a, b, true);
}
var properties_initialized_stringJs_kt_nta8o4;
function _init_properties_stringJs_kt__bg7zye() {
  if (!properties_initialized_stringJs_kt_nta8o4) {
    properties_initialized_stringJs_kt_nta8o4 = true;
    var tmp = STRING_CASE_INSENSITIVE_ORDER$lambda;
    STRING_CASE_INSENSITIVE_ORDER = new sam$kotlin_Comparator$0(tmp);
  }
}
function replace(_this__u8e3s4, oldChar, newChar, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp2 = new RegExp(Companion_getInstance_4().a8(toString(oldChar)), ignoreCase ? 'gui' : 'gu');
  // Inline function 'kotlin.text.nativeReplace' call
  var replacement = toString(newChar);
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.replace(tmp2, replacement);
}
function repeat(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = "Count 'n' must be non-negative, but was " + n + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var tmp;
  switch (n) {
    case 0:
      tmp = '';
      break;
    case 1:
      tmp = toString_1(_this__u8e3s4);
      break;
    default:
      var result = '';
      // Inline function 'kotlin.text.isEmpty' call

      if (!(charSequenceLength(_this__u8e3s4) === 0)) {
        var s = toString_1(_this__u8e3s4);
        var count = n;
        $l$loop: while (true) {
          if ((count & 1) === 1) {
            result = result + s;
          }
          count = count >>> 1 | 0;
          if (count === 0) {
            break $l$loop;
          }
          s = s + s;
        }
      }

      return result;
  }
  return tmp;
}
function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
}
function get_REPLACEMENT_BYTE_SEQUENCE() {
  _init_properties_utf8Encoding_kt__9thjs4();
  return REPLACEMENT_BYTE_SEQUENCE;
}
var REPLACEMENT_BYTE_SEQUENCE;
function encodeUtf8(string, startIndex, endIndex, throwOnMalformed) {
  _init_properties_utf8Encoding_kt__9thjs4();
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.require' call
  if (!(startIndex >= 0 && endIndex <= string.length && startIndex <= endIndex)) {
    var message = 'Failed requirement.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var bytes = new Int8Array(imul_0(endIndex - startIndex | 0, 3));
  var byteIndex = 0;
  var charIndex = startIndex;
  while (charIndex < endIndex) {
    var _unary__edvuaz = charIndex;
    charIndex = _unary__edvuaz + 1 | 0;
    // Inline function 'kotlin.code' call
    var this_0 = charCodeAt(string, _unary__edvuaz);
    var code = Char__toInt_impl_vasixd(this_0);
    if (code < 128) {
      var _unary__edvuaz_0 = byteIndex;
      byteIndex = _unary__edvuaz_0 + 1 | 0;
      bytes[_unary__edvuaz_0] = toByte(code);
    } else if (code < 2048) {
      var _unary__edvuaz_1 = byteIndex;
      byteIndex = _unary__edvuaz_1 + 1 | 0;
      bytes[_unary__edvuaz_1] = toByte(code >> 6 | 192);
      var _unary__edvuaz_2 = byteIndex;
      byteIndex = _unary__edvuaz_2 + 1 | 0;
      bytes[_unary__edvuaz_2] = toByte(code & 63 | 128);
    } else if (code < 55296 || code >= 57344) {
      var _unary__edvuaz_3 = byteIndex;
      byteIndex = _unary__edvuaz_3 + 1 | 0;
      bytes[_unary__edvuaz_3] = toByte(code >> 12 | 224);
      var _unary__edvuaz_4 = byteIndex;
      byteIndex = _unary__edvuaz_4 + 1 | 0;
      bytes[_unary__edvuaz_4] = toByte(code >> 6 & 63 | 128);
      var _unary__edvuaz_5 = byteIndex;
      byteIndex = _unary__edvuaz_5 + 1 | 0;
      bytes[_unary__edvuaz_5] = toByte(code & 63 | 128);
    } else {
      var codePoint = codePointFromSurrogate(string, code, charIndex, endIndex, throwOnMalformed);
      if (codePoint <= 0) {
        var _unary__edvuaz_6 = byteIndex;
        byteIndex = _unary__edvuaz_6 + 1 | 0;
        bytes[_unary__edvuaz_6] = get_REPLACEMENT_BYTE_SEQUENCE()[0];
        var _unary__edvuaz_7 = byteIndex;
        byteIndex = _unary__edvuaz_7 + 1 | 0;
        bytes[_unary__edvuaz_7] = get_REPLACEMENT_BYTE_SEQUENCE()[1];
        var _unary__edvuaz_8 = byteIndex;
        byteIndex = _unary__edvuaz_8 + 1 | 0;
        bytes[_unary__edvuaz_8] = get_REPLACEMENT_BYTE_SEQUENCE()[2];
      } else {
        var _unary__edvuaz_9 = byteIndex;
        byteIndex = _unary__edvuaz_9 + 1 | 0;
        bytes[_unary__edvuaz_9] = toByte(codePoint >> 18 | 240);
        var _unary__edvuaz_10 = byteIndex;
        byteIndex = _unary__edvuaz_10 + 1 | 0;
        bytes[_unary__edvuaz_10] = toByte(codePoint >> 12 & 63 | 128);
        var _unary__edvuaz_11 = byteIndex;
        byteIndex = _unary__edvuaz_11 + 1 | 0;
        bytes[_unary__edvuaz_11] = toByte(codePoint >> 6 & 63 | 128);
        var _unary__edvuaz_12 = byteIndex;
        byteIndex = _unary__edvuaz_12 + 1 | 0;
        bytes[_unary__edvuaz_12] = toByte(codePoint & 63 | 128);
        charIndex = charIndex + 1 | 0;
      }
    }
  }
  return bytes.length === byteIndex ? bytes : copyOf_1(bytes, byteIndex);
}
function decodeUtf8(bytes, startIndex, endIndex, throwOnMalformed) {
  _init_properties_utf8Encoding_kt__9thjs4();
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.require' call
  if (!(startIndex >= 0 && endIndex <= bytes.length && startIndex <= endIndex)) {
    var message = 'Failed requirement.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var byteIndex = startIndex;
  var stringBuilder = StringBuilder_init_$Create$_1();
  while (byteIndex < endIndex) {
    var _unary__edvuaz = byteIndex;
    byteIndex = _unary__edvuaz + 1 | 0;
    var byte = bytes[_unary__edvuaz];
    if (byte >= 0)
      stringBuilder.g7(numberToChar(byte));
    else if (byte >> 5 === -2) {
      var code = codePointFrom2(bytes, byte, byteIndex, endIndex, throwOnMalformed);
      if (code <= 0) {
        stringBuilder.g7(_Char___init__impl__6a9atx(65533));
        byteIndex = byteIndex + (-code | 0) | 0;
      } else {
        stringBuilder.g7(numberToChar(code));
        byteIndex = byteIndex + 1 | 0;
      }
    } else if (byte >> 4 === -2) {
      var code_0 = codePointFrom3(bytes, byte, byteIndex, endIndex, throwOnMalformed);
      if (code_0 <= 0) {
        stringBuilder.g7(_Char___init__impl__6a9atx(65533));
        byteIndex = byteIndex + (-code_0 | 0) | 0;
      } else {
        stringBuilder.g7(numberToChar(code_0));
        byteIndex = byteIndex + 2 | 0;
      }
    } else if (byte >> 3 === -2) {
      var code_1 = codePointFrom4(bytes, byte, byteIndex, endIndex, throwOnMalformed);
      if (code_1 <= 0) {
        stringBuilder.g7(_Char___init__impl__6a9atx(65533));
        byteIndex = byteIndex + (-code_1 | 0) | 0;
      } else {
        var high = (code_1 - 65536 | 0) >> 10 | 55296;
        var low = code_1 & 1023 | 56320;
        stringBuilder.g7(numberToChar(high));
        stringBuilder.g7(numberToChar(low));
        byteIndex = byteIndex + 3 | 0;
      }
    } else {
      malformed(0, byteIndex, throwOnMalformed);
      stringBuilder.g7(_Char___init__impl__6a9atx(65533));
    }
  }
  return stringBuilder.toString();
}
function codePointFromSurrogate(string, high, index, endIndex, throwOnMalformed) {
  _init_properties_utf8Encoding_kt__9thjs4();
  if (!(55296 <= high ? high <= 56319 : false) || index >= endIndex) {
    return malformed(0, index, throwOnMalformed);
  }
  // Inline function 'kotlin.code' call
  var this_0 = charCodeAt(string, index);
  var low = Char__toInt_impl_vasixd(this_0);
  if (!(56320 <= low ? low <= 57343 : false)) {
    return malformed(0, index, throwOnMalformed);
  }
  return 65536 + ((high & 1023) << 10) | 0 | low & 1023;
}
function codePointFrom2(bytes, byte1, index, endIndex, throwOnMalformed) {
  _init_properties_utf8Encoding_kt__9thjs4();
  if ((byte1 & 30) === 0 || index >= endIndex) {
    return malformed(0, index, throwOnMalformed);
  }
  var byte2 = bytes[index];
  if (!((byte2 & 192) === 128)) {
    return malformed(0, index, throwOnMalformed);
  }
  return byte1 << 6 ^ byte2 ^ 3968;
}
function codePointFrom3(bytes, byte1, index, endIndex, throwOnMalformed) {
  _init_properties_utf8Encoding_kt__9thjs4();
  if (index >= endIndex) {
    return malformed(0, index, throwOnMalformed);
  }
  var byte2 = bytes[index];
  if ((byte1 & 15) === 0) {
    if (!((byte2 & 224) === 160)) {
      return malformed(0, index, throwOnMalformed);
    }
  } else if ((byte1 & 15) === 13) {
    if (!((byte2 & 224) === 128)) {
      return malformed(0, index, throwOnMalformed);
    }
  } else if (!((byte2 & 192) === 128)) {
    return malformed(0, index, throwOnMalformed);
  }
  if ((index + 1 | 0) === endIndex) {
    return malformed(1, index, throwOnMalformed);
  }
  var byte3 = bytes[index + 1 | 0];
  if (!((byte3 & 192) === 128)) {
    return malformed(1, index, throwOnMalformed);
  }
  return byte1 << 12 ^ byte2 << 6 ^ byte3 ^ -123008;
}
function codePointFrom4(bytes, byte1, index, endIndex, throwOnMalformed) {
  _init_properties_utf8Encoding_kt__9thjs4();
  if (index >= endIndex) {
    return malformed(0, index, throwOnMalformed);
  }
  var byte2 = bytes[index];
  if ((byte1 & 15) === 0) {
    if ((byte2 & 240) <= 128) {
      return malformed(0, index, throwOnMalformed);
    }
  } else if ((byte1 & 15) === 4) {
    if (!((byte2 & 240) === 128)) {
      return malformed(0, index, throwOnMalformed);
    }
  } else if ((byte1 & 15) > 4) {
    return malformed(0, index, throwOnMalformed);
  }
  if (!((byte2 & 192) === 128)) {
    return malformed(0, index, throwOnMalformed);
  }
  if ((index + 1 | 0) === endIndex) {
    return malformed(1, index, throwOnMalformed);
  }
  var byte3 = bytes[index + 1 | 0];
  if (!((byte3 & 192) === 128)) {
    return malformed(1, index, throwOnMalformed);
  }
  if ((index + 2 | 0) === endIndex) {
    return malformed(2, index, throwOnMalformed);
  }
  var byte4 = bytes[index + 2 | 0];
  if (!((byte4 & 192) === 128)) {
    return malformed(2, index, throwOnMalformed);
  }
  return byte1 << 18 ^ byte2 << 12 ^ byte3 << 6 ^ byte4 ^ 3678080;
}
function malformed(size, index, throwOnMalformed) {
  _init_properties_utf8Encoding_kt__9thjs4();
  if (throwOnMalformed)
    throw new CharacterCodingException('Malformed sequence starting at ' + (index - 1 | 0));
  return -size | 0;
}
var properties_initialized_utf8Encoding_kt_eee1vq;
function _init_properties_utf8Encoding_kt__9thjs4() {
  if (!properties_initialized_utf8Encoding_kt_eee1vq) {
    properties_initialized_utf8Encoding_kt_eee1vq = true;
    // Inline function 'kotlin.byteArrayOf' call
    REPLACEMENT_BYTE_SEQUENCE = new Int8Array([-17, -65, -67]);
  }
}
function AbstractCollection$toString$lambda(this$0) {
  return function (it) {
    return it === this$0 ? '(this Collection)' : toString_0(it);
  };
}
function AbstractCollection() {
}
protoOf(AbstractCollection).r = function (element) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(this, Collection)) {
      tmp = this.j();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = this.g();
    while (_iterator__ex2g4s.h()) {
      var element_0 = _iterator__ex2g4s.i();
      if (equals(element_0, element)) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
};
protoOf(AbstractCollection).m1 = function (elements) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(elements, Collection)) {
      tmp = elements.j();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = elements.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (!this.r(element)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(AbstractCollection).j = function () {
  return this.l() === 0;
};
protoOf(AbstractCollection).toString = function () {
  return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
};
protoOf(AbstractCollection).toArray = function () {
  return collectionToArray(this);
};
function SubList_0(list, fromIndex, toIndex) {
  AbstractList.call(this);
  this.d8_1 = list;
  this.e8_1 = fromIndex;
  this.f8_1 = 0;
  Companion_instance_5.n2(this.e8_1, toIndex, this.d8_1.l());
  this.f8_1 = toIndex - this.e8_1 | 0;
}
protoOf(SubList_0).k = function (index) {
  Companion_instance_5.p3(index, this.f8_1);
  return this.d8_1.k(this.e8_1 + index | 0);
};
protoOf(SubList_0).l = function () {
  return this.f8_1;
};
protoOf(SubList_0).n1 = function (fromIndex, toIndex) {
  Companion_instance_5.n2(fromIndex, toIndex, this.f8_1);
  return new SubList_0(this.d8_1, this.e8_1 + fromIndex | 0, this.e8_1 + toIndex | 0);
};
function IteratorImpl_0($outer) {
  this.h8_1 = $outer;
  this.g8_1 = 0;
}
protoOf(IteratorImpl_0).h = function () {
  return this.g8_1 < this.h8_1.l();
};
protoOf(IteratorImpl_0).i = function () {
  if (!this.h())
    throw NoSuchElementException_init_$Create$();
  var _unary__edvuaz = this.g8_1;
  this.g8_1 = _unary__edvuaz + 1 | 0;
  return this.h8_1.k(_unary__edvuaz);
};
function ListIteratorImpl_0($outer, index) {
  this.k8_1 = $outer;
  IteratorImpl_0.call(this, $outer);
  Companion_instance_5.f3(index, this.k8_1.l());
  this.g8_1 = index;
}
protoOf(ListIteratorImpl_0).g3 = function () {
  return this.g8_1 > 0;
};
protoOf(ListIteratorImpl_0).h3 = function () {
  return this.g8_1;
};
protoOf(ListIteratorImpl_0).i3 = function () {
  if (!this.g3())
    throw NoSuchElementException_init_$Create$();
  this.g8_1 = this.g8_1 - 1 | 0;
  return this.k8_1.k(this.g8_1);
};
protoOf(ListIteratorImpl_0).j3 = function () {
  return this.g8_1 - 1 | 0;
};
function Companion_5() {
  this.m2_1 = 2147483639;
}
protoOf(Companion_5).p3 = function (index, size) {
  if (index < 0 || index >= size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_5).f3 = function (index, size) {
  if (index < 0 || index > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_5).n2 = function (fromIndex, toIndex, size) {
  if (fromIndex < 0 || toIndex > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
  }
  if (fromIndex > toIndex) {
    throw IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
  }
};
protoOf(Companion_5).f6 = function (oldCapacity, minCapacity) {
  var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
  if ((newCapacity - minCapacity | 0) < 0)
    newCapacity = minCapacity;
  if ((newCapacity - 2147483639 | 0) > 0)
    newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
  return newCapacity;
};
protoOf(Companion_5).s3 = function (c) {
  var hashCode = 1;
  var _iterator__ex2g4s = c.g();
  while (_iterator__ex2g4s.h()) {
    var e = _iterator__ex2g4s.i();
    var tmp = imul_0(31, hashCode);
    var tmp1_elvis_lhs = e == null ? null : hashCode_0(e);
    hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  }
  return hashCode;
};
protoOf(Companion_5).r3 = function (c, other) {
  if (!(c.l() === other.l()))
    return false;
  var otherIterator = other.g();
  var _iterator__ex2g4s = c.g();
  while (_iterator__ex2g4s.h()) {
    var elem = _iterator__ex2g4s.i();
    var elemOther = otherIterator.i();
    if (!equals(elem, elemOther)) {
      return false;
    }
  }
  return true;
};
var Companion_instance_5;
function Companion_getInstance_5() {
  return Companion_instance_5;
}
function AbstractList() {
  AbstractCollection.call(this);
}
protoOf(AbstractList).g = function () {
  return new IteratorImpl_0(this);
};
protoOf(AbstractList).s = function (element) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.indexOfFirst' call
    var index = 0;
    var _iterator__ex2g4s = this.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      if (equals(item, element)) {
        tmp$ret$0 = index;
        break $l$block;
      }
      index = index + 1 | 0;
    }
    tmp$ret$0 = -1;
  }
  return tmp$ret$0;
};
protoOf(AbstractList).q = function (index) {
  return new ListIteratorImpl_0(this, index);
};
protoOf(AbstractList).n1 = function (fromIndex, toIndex) {
  return new SubList_0(this, fromIndex, toIndex);
};
protoOf(AbstractList).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtList) : false))
    return false;
  return Companion_instance_5.r3(this, other);
};
protoOf(AbstractList).hashCode = function () {
  return Companion_instance_5.s3(this);
};
function toString_2($this, entry) {
  return toString_3($this, entry.o1()) + '=' + toString_3($this, entry.p1());
}
function toString_3($this, o) {
  return o === $this ? '(this Map)' : toString_0(o);
}
function implFindEntry($this, key) {
  var tmp0 = $this.t1();
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (equals(element.o1(), key)) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  return tmp$ret$0;
}
function Companion_6() {
}
var Companion_instance_6;
function Companion_getInstance_6() {
  return Companion_instance_6;
}
function AbstractMap$toString$lambda(this$0) {
  return function (it) {
    return toString_2(this$0, it);
  };
}
function AbstractMap() {
  this.d4_1 = null;
  this.e4_1 = null;
}
protoOf(AbstractMap).q1 = function (key) {
  return !(implFindEntry(this, key) == null);
};
protoOf(AbstractMap).r1 = function (value) {
  var tmp0 = this.t1();
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.j();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (equals(element.p1(), value)) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
};
protoOf(AbstractMap).f4 = function (entry) {
  if (!(!(entry == null) ? isInterface(entry, Entry) : false))
    return false;
  var key = entry.o1();
  var value = entry.p1();
  // Inline function 'kotlin.collections.get' call
  var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).s1(key);
  if (!equals(value, ourValue)) {
    return false;
  }
  var tmp;
  if (ourValue == null) {
    // Inline function 'kotlin.collections.containsKey' call
    tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).q1(key);
  } else {
    tmp = false;
  }
  if (tmp) {
    return false;
  }
  return true;
};
protoOf(AbstractMap).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtMap) : false))
    return false;
  if (!(this.l() === other.l()))
    return false;
  var tmp0 = other.t1();
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.j();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (!this.f4(element)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(AbstractMap).s1 = function (key) {
  var tmp0_safe_receiver = implFindEntry(this, key);
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.p1();
};
protoOf(AbstractMap).hashCode = function () {
  return hashCode_0(this.t1());
};
protoOf(AbstractMap).j = function () {
  return this.l() === 0;
};
protoOf(AbstractMap).l = function () {
  return this.t1().l();
};
protoOf(AbstractMap).toString = function () {
  var tmp = this.t1();
  return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
};
function Companion_7() {
}
protoOf(Companion_7).h4 = function (c) {
  var hashCode = 0;
  var _iterator__ex2g4s = c.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = hashCode;
    var tmp1_elvis_lhs = element == null ? null : hashCode_0(element);
    hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  }
  return hashCode;
};
protoOf(Companion_7).g4 = function (c, other) {
  if (!(c.l() === other.l()))
    return false;
  return c.m1(other);
};
var Companion_instance_7;
function Companion_getInstance_7() {
  return Companion_instance_7;
}
function ArrayDeque_init_$Init$($this) {
  AbstractMutableList.call($this);
  ArrayDeque.call($this);
  $this.n8_1 = Companion_getInstance_8().p8_1;
  return $this;
}
function ArrayDeque_init_$Create$() {
  return ArrayDeque_init_$Init$(objectCreate(protoOf(ArrayDeque)));
}
function ensureCapacity_0($this, minCapacity) {
  if (minCapacity < 0)
    throw IllegalStateException_init_$Create$_0('Deque is too big.');
  if (minCapacity <= $this.n8_1.length)
    return Unit_instance;
  if ($this.n8_1 === Companion_getInstance_8().p8_1) {
    var tmp = $this;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = coerceAtLeast(minCapacity, 10);
    tmp.n8_1 = Array(size);
    return Unit_instance;
  }
  var newCapacity = Companion_instance_5.f6($this.n8_1.length, minCapacity);
  copyElements($this, newCapacity);
}
function copyElements($this, newCapacity) {
  // Inline function 'kotlin.arrayOfNulls' call
  var newElements = Array(newCapacity);
  var tmp0 = $this.n8_1;
  var tmp6 = $this.m8_1;
  // Inline function 'kotlin.collections.copyInto' call
  var endIndex = $this.n8_1.length;
  arrayCopy(tmp0, newElements, 0, tmp6, endIndex);
  var tmp0_0 = $this.n8_1;
  var tmp4 = $this.n8_1.length - $this.m8_1 | 0;
  // Inline function 'kotlin.collections.copyInto' call
  var endIndex_0 = $this.m8_1;
  arrayCopy(tmp0_0, newElements, tmp4, 0, endIndex_0);
  $this.m8_1 = 0;
  $this.n8_1 = newElements;
}
function positiveMod($this, index) {
  return index >= $this.n8_1.length ? index - $this.n8_1.length | 0 : index;
}
function negativeMod($this, index) {
  return index < 0 ? index + $this.n8_1.length | 0 : index;
}
function incremented($this, index) {
  return index === get_lastIndex($this.n8_1) ? 0 : index + 1 | 0;
}
function decremented($this, index) {
  return index === 0 ? get_lastIndex($this.n8_1) : index - 1 | 0;
}
function copyCollectionElements($this, internalIndex, elements) {
  var iterator = elements.g();
  var inductionVariable = internalIndex;
  var last = $this.n8_1.length;
  if (inductionVariable < last)
    $l$loop: do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!iterator.h())
        break $l$loop;
      $this.n8_1[index] = iterator.i();
    }
     while (inductionVariable < last);
  var inductionVariable_0 = 0;
  var last_0 = $this.m8_1;
  if (inductionVariable_0 < last_0)
    $l$loop_0: do {
      var index_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      if (!iterator.h())
        break $l$loop_0;
      $this.n8_1[index_0] = iterator.i();
    }
     while (inductionVariable_0 < last_0);
  $this.o8_1 = $this.o8_1 + elements.l() | 0;
}
function removeRangeShiftPreceding($this, fromIndex, toIndex) {
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = fromIndex - 1 | 0;
  var copyFromIndex = positiveMod($this, $this.m8_1 + index | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index_0 = toIndex - 1 | 0;
  var copyToIndex = positiveMod($this, $this.m8_1 + index_0 | 0);
  var copyCount = fromIndex;
  while (copyCount > 0) {
    var tmp0 = copyCount;
    var tmp2 = copyFromIndex + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var c = copyToIndex + 1 | 0;
    var segmentLength = Math.min(tmp0, tmp2, c);
    var tmp0_0 = $this.n8_1;
    var tmp2_0 = $this.n8_1;
    var tmp4 = (copyToIndex - segmentLength | 0) + 1 | 0;
    var tmp6 = (copyFromIndex - segmentLength | 0) + 1 | 0;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = copyFromIndex + 1 | 0;
    arrayCopy(tmp0_0, tmp2_0, tmp4, tmp6, endIndex);
    copyFromIndex = negativeMod($this, copyFromIndex - segmentLength | 0);
    copyToIndex = negativeMod($this, copyToIndex - segmentLength | 0);
    copyCount = copyCount - segmentLength | 0;
  }
}
function removeRangeShiftSucceeding($this, fromIndex, toIndex) {
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var copyFromIndex = positiveMod($this, $this.m8_1 + toIndex | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var copyToIndex = positiveMod($this, $this.m8_1 + fromIndex | 0);
  var copyCount = $this.o8_1 - toIndex | 0;
  while (copyCount > 0) {
    var tmp0 = copyCount;
    var tmp2 = $this.n8_1.length - copyFromIndex | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var c = $this.n8_1.length - copyToIndex | 0;
    var segmentLength = Math.min(tmp0, tmp2, c);
    var tmp0_0 = $this.n8_1;
    var tmp2_0 = $this.n8_1;
    var tmp4 = copyToIndex;
    var tmp6 = copyFromIndex;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = copyFromIndex + segmentLength | 0;
    arrayCopy(tmp0_0, tmp2_0, tmp4, tmp6, endIndex);
    copyFromIndex = positiveMod($this, copyFromIndex + segmentLength | 0);
    copyToIndex = positiveMod($this, copyToIndex + segmentLength | 0);
    copyCount = copyCount - segmentLength | 0;
  }
}
function nullifyNonEmpty($this, internalFromIndex, internalToIndex) {
  if (internalFromIndex < internalToIndex) {
    fill($this.n8_1, null, internalFromIndex, internalToIndex);
  } else {
    fill($this.n8_1, null, internalFromIndex, $this.n8_1.length);
    fill($this.n8_1, null, 0, internalToIndex);
  }
}
function registerModification_0($this) {
  $this.z2_1 = $this.z2_1 + 1 | 0;
}
function Companion_8() {
  Companion_instance_8 = this;
  var tmp = this;
  // Inline function 'kotlin.emptyArray' call
  tmp.p8_1 = [];
  this.q8_1 = 10;
}
var Companion_instance_8;
function Companion_getInstance_8() {
  if (Companion_instance_8 == null)
    new Companion_8();
  return Companion_instance_8;
}
protoOf(ArrayDeque).l = function () {
  return this.o8_1;
};
protoOf(ArrayDeque).j = function () {
  return this.o8_1 === 0;
};
protoOf(ArrayDeque).r8 = function (element) {
  registerModification_0(this);
  ensureCapacity_0(this, this.o8_1 + 1 | 0);
  this.m8_1 = decremented(this, this.m8_1);
  this.n8_1[this.m8_1] = element;
  this.o8_1 = this.o8_1 + 1 | 0;
};
protoOf(ArrayDeque).s8 = function (element) {
  registerModification_0(this);
  ensureCapacity_0(this, this.o8_1 + 1 | 0);
  var tmp = this.n8_1;
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = this.o8_1;
  tmp[positiveMod(this, this.m8_1 + index | 0)] = element;
  this.o8_1 = this.o8_1 + 1 | 0;
};
protoOf(ArrayDeque).t8 = function () {
  if (this.j())
    throw NoSuchElementException_init_$Create$_0('ArrayDeque is empty.');
  registerModification_0(this);
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var internalIndex = this.m8_1;
  var element = this.n8_1[internalIndex];
  this.n8_1[this.m8_1] = null;
  this.m8_1 = incremented(this, this.m8_1);
  this.o8_1 = this.o8_1 - 1 | 0;
  return element;
};
protoOf(ArrayDeque).u8 = function () {
  if (this.j())
    throw NoSuchElementException_init_$Create$_0('ArrayDeque is empty.');
  registerModification_0(this);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = get_lastIndex_2(this);
  var internalLastIndex = positiveMod(this, this.m8_1 + index | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var element = this.n8_1[internalLastIndex];
  this.n8_1[internalLastIndex] = null;
  this.o8_1 = this.o8_1 - 1 | 0;
  return element;
};
protoOf(ArrayDeque).f = function (element) {
  this.s8(element);
  return true;
};
protoOf(ArrayDeque).o3 = function (index, element) {
  Companion_instance_5.f3(index, this.o8_1);
  if (index === this.o8_1) {
    this.s8(element);
    return Unit_instance;
  } else if (index === 0) {
    this.r8(element);
    return Unit_instance;
  }
  registerModification_0(this);
  ensureCapacity_0(this, this.o8_1 + 1 | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var internalIndex = positiveMod(this, this.m8_1 + index | 0);
  if (index < (this.o8_1 + 1 | 0) >> 1) {
    var decrementedInternalIndex = decremented(this, internalIndex);
    var decrementedHead = decremented(this, this.m8_1);
    if (decrementedInternalIndex >= this.m8_1) {
      this.n8_1[decrementedHead] = this.n8_1[this.m8_1];
      var tmp0 = this.n8_1;
      var tmp2 = this.n8_1;
      var tmp4 = this.m8_1;
      var tmp6 = this.m8_1 + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = decrementedInternalIndex + 1 | 0;
      arrayCopy(tmp0, tmp2, tmp4, tmp6, endIndex);
    } else {
      var tmp0_0 = this.n8_1;
      var tmp2_0 = this.n8_1;
      var tmp4_0 = this.m8_1 - 1 | 0;
      var tmp6_0 = this.m8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_0 = this.n8_1.length;
      arrayCopy(tmp0_0, tmp2_0, tmp4_0, tmp6_0, endIndex_0);
      this.n8_1[this.n8_1.length - 1 | 0] = this.n8_1[0];
      var tmp0_1 = this.n8_1;
      var tmp2_1 = this.n8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_1 = decrementedInternalIndex + 1 | 0;
      arrayCopy(tmp0_1, tmp2_1, 0, 1, endIndex_1);
    }
    this.n8_1[decrementedInternalIndex] = element;
    this.m8_1 = decrementedHead;
  } else {
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index_0 = this.o8_1;
    var tail = positiveMod(this, this.m8_1 + index_0 | 0);
    if (internalIndex < tail) {
      var tmp0_2 = this.n8_1;
      var tmp2_2 = this.n8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destinationOffset = internalIndex + 1 | 0;
      arrayCopy(tmp0_2, tmp2_2, destinationOffset, internalIndex, tail);
    } else {
      var tmp0_3 = this.n8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destination = this.n8_1;
      arrayCopy(tmp0_3, destination, 1, 0, tail);
      this.n8_1[0] = this.n8_1[this.n8_1.length - 1 | 0];
      var tmp0_4 = this.n8_1;
      var tmp2_3 = this.n8_1;
      var tmp4_1 = internalIndex + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_2 = this.n8_1.length - 1 | 0;
      arrayCopy(tmp0_4, tmp2_3, tmp4_1, internalIndex, endIndex_2);
    }
    this.n8_1[internalIndex] = element;
  }
  this.o8_1 = this.o8_1 + 1 | 0;
};
protoOf(ArrayDeque).p = function (elements) {
  if (elements.j())
    return false;
  registerModification_0(this);
  ensureCapacity_0(this, this.o8_1 + elements.l() | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = this.o8_1;
  var tmp$ret$0 = positiveMod(this, this.m8_1 + index | 0);
  copyCollectionElements(this, tmp$ret$0, elements);
  return true;
};
protoOf(ArrayDeque).k = function (index) {
  Companion_instance_5.p3(index, this.o8_1);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var internalIndex = positiveMod(this, this.m8_1 + index | 0);
  return this.n8_1[internalIndex];
};
protoOf(ArrayDeque).u = function (index, element) {
  Companion_instance_5.p3(index, this.o8_1);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var internalIndex = positiveMod(this, this.m8_1 + index | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var oldElement = this.n8_1[internalIndex];
  this.n8_1[internalIndex] = element;
  return oldElement;
};
protoOf(ArrayDeque).r = function (element) {
  return !(this.s(element) === -1);
};
protoOf(ArrayDeque).s = function (element) {
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = this.o8_1;
  var tail = positiveMod(this, this.m8_1 + index | 0);
  if (this.m8_1 < tail) {
    var inductionVariable = this.m8_1;
    if (inductionVariable < tail)
      do {
        var index_0 = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (equals(element, this.n8_1[index_0]))
          return index_0 - this.m8_1 | 0;
      }
       while (inductionVariable < tail);
  } else {
    var tmp;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!this.j()) {
      tmp = this.m8_1 >= tail;
    } else {
      tmp = false;
    }
    if (tmp) {
      var inductionVariable_0 = this.m8_1;
      var last = this.n8_1.length;
      if (inductionVariable_0 < last)
        do {
          var index_1 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals(element, this.n8_1[index_1]))
            return index_1 - this.m8_1 | 0;
        }
         while (inductionVariable_0 < last);
      var inductionVariable_1 = 0;
      if (inductionVariable_1 < tail)
        do {
          var index_2 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          if (equals(element, this.n8_1[index_2]))
            return (index_2 + this.n8_1.length | 0) - this.m8_1 | 0;
        }
         while (inductionVariable_1 < tail);
    }
  }
  return -1;
};
protoOf(ArrayDeque).s2 = function (element) {
  var index = this.s(element);
  if (index === -1)
    return false;
  this.a3(index);
  return true;
};
protoOf(ArrayDeque).a3 = function (index) {
  Companion_instance_5.p3(index, this.o8_1);
  if (index === get_lastIndex_2(this)) {
    return this.u8();
  } else if (index === 0) {
    return this.t8();
  }
  registerModification_0(this);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var internalIndex = positiveMod(this, this.m8_1 + index | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var element = this.n8_1[internalIndex];
  if (index < this.o8_1 >> 1) {
    if (internalIndex >= this.m8_1) {
      var tmp0 = this.n8_1;
      var tmp2 = this.n8_1;
      var tmp4 = this.m8_1 + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var startIndex = this.m8_1;
      arrayCopy(tmp0, tmp2, tmp4, startIndex, internalIndex);
    } else {
      var tmp0_0 = this.n8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destination = this.n8_1;
      arrayCopy(tmp0_0, destination, 1, 0, internalIndex);
      this.n8_1[0] = this.n8_1[this.n8_1.length - 1 | 0];
      var tmp0_1 = this.n8_1;
      var tmp2_0 = this.n8_1;
      var tmp4_0 = this.m8_1 + 1 | 0;
      var tmp6 = this.m8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = this.n8_1.length - 1 | 0;
      arrayCopy(tmp0_1, tmp2_0, tmp4_0, tmp6, endIndex);
    }
    this.n8_1[this.m8_1] = null;
    this.m8_1 = incremented(this, this.m8_1);
  } else {
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index_0 = get_lastIndex_2(this);
    var internalLastIndex = positiveMod(this, this.m8_1 + index_0 | 0);
    if (internalIndex <= internalLastIndex) {
      var tmp0_2 = this.n8_1;
      var tmp2_1 = this.n8_1;
      var tmp6_0 = internalIndex + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_0 = internalLastIndex + 1 | 0;
      arrayCopy(tmp0_2, tmp2_1, internalIndex, tmp6_0, endIndex_0);
    } else {
      var tmp0_3 = this.n8_1;
      var tmp2_2 = this.n8_1;
      var tmp6_1 = internalIndex + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_1 = this.n8_1.length;
      arrayCopy(tmp0_3, tmp2_2, internalIndex, tmp6_1, endIndex_1);
      this.n8_1[this.n8_1.length - 1 | 0] = this.n8_1[0];
      var tmp0_4 = this.n8_1;
      var tmp2_3 = this.n8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_2 = internalLastIndex + 1 | 0;
      arrayCopy(tmp0_4, tmp2_3, 0, 1, endIndex_2);
    }
    this.n8_1[internalLastIndex] = null;
  }
  this.o8_1 = this.o8_1 - 1 | 0;
  return element;
};
protoOf(ArrayDeque).v2 = function () {
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!this.j()) {
    registerModification_0(this);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = this.o8_1;
    var tail = positiveMod(this, this.m8_1 + index | 0);
    nullifyNonEmpty(this, this.m8_1, tail);
  }
  this.m8_1 = 0;
  this.o8_1 = 0;
};
protoOf(ArrayDeque).v8 = function (array) {
  var tmp = array.length >= this.o8_1 ? array : arrayOfNulls(array, this.o8_1);
  var dest = isArray(tmp) ? tmp : THROW_CCE();
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = this.o8_1;
  var tail = positiveMod(this, this.m8_1 + index | 0);
  if (this.m8_1 < tail) {
    var tmp0 = this.n8_1;
    // Inline function 'kotlin.collections.copyInto' call
    var startIndex = this.m8_1;
    arrayCopy(tmp0, dest, 0, startIndex, tail);
  } else {
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!this.j()) {
      var tmp0_0 = this.n8_1;
      var tmp6 = this.m8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = this.n8_1.length;
      arrayCopy(tmp0_0, dest, 0, tmp6, endIndex);
      var tmp0_1 = this.n8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destinationOffset = this.n8_1.length - this.m8_1 | 0;
      arrayCopy(tmp0_1, dest, destinationOffset, 0, tail);
    }
  }
  var tmp_0 = terminateCollectionToArray(this.o8_1, dest);
  return isArray(tmp_0) ? tmp_0 : THROW_CCE();
};
protoOf(ArrayDeque).j4 = function () {
  // Inline function 'kotlin.arrayOfNulls' call
  var size = this.o8_1;
  var tmp$ret$0 = Array(size);
  return this.v8(tmp$ret$0);
};
protoOf(ArrayDeque).toArray = function () {
  return this.j4();
};
protoOf(ArrayDeque).q3 = function (fromIndex, toIndex) {
  Companion_instance_5.n2(fromIndex, toIndex, this.o8_1);
  var length = toIndex - fromIndex | 0;
  if (length === 0)
    return Unit_instance;
  else if (length === this.o8_1) {
    this.v2();
    return Unit_instance;
  } else if (length === 1) {
    this.a3(fromIndex);
    return Unit_instance;
  }
  registerModification_0(this);
  if (fromIndex < (this.o8_1 - toIndex | 0)) {
    removeRangeShiftPreceding(this, fromIndex, toIndex);
    var newHead = positiveMod(this, this.m8_1 + length | 0);
    nullifyNonEmpty(this, this.m8_1, newHead);
    this.m8_1 = newHead;
  } else {
    removeRangeShiftSucceeding(this, fromIndex, toIndex);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = this.o8_1;
    var tail = positiveMod(this, this.m8_1 + index | 0);
    nullifyNonEmpty(this, negativeMod(this, tail - length | 0), tail);
  }
  this.o8_1 = this.o8_1 - length | 0;
};
function ArrayDeque() {
  Companion_getInstance_8();
  this.m8_1 = 0;
  this.o8_1 = 0;
}
function get_lastIndex_2(_this__u8e3s4) {
  return _this__u8e3s4.l() - 1 | 0;
}
function throwIndexOverflow() {
  throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
}
function collectionToArrayCommonImpl(collection) {
  if (collection.j()) {
    // Inline function 'kotlin.emptyArray' call
    return [];
  }
  // Inline function 'kotlin.arrayOfNulls' call
  var size = collection.l();
  var destination = Array(size);
  var iterator = collection.g();
  var index = 0;
  while (iterator.h()) {
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    destination[_unary__edvuaz] = iterator.i();
  }
  return destination;
}
function listOf_0(elements) {
  return elements.length > 0 ? asList(elements) : emptyList();
}
function get_indices_1(_this__u8e3s4) {
  return numberRangeToNumber(0, _this__u8e3s4.l() - 1 | 0);
}
function emptyList() {
  return EmptyList_getInstance();
}
function listOfNotNull(elements) {
  return filterNotNull(elements);
}
function optimizeReadOnlyList(_this__u8e3s4) {
  switch (_this__u8e3s4.l()) {
    case 0:
      return emptyList();
    case 1:
      return listOf(_this__u8e3s4.k(0));
    default:
      return _this__u8e3s4;
  }
}
function EmptyList() {
  EmptyList_instance = this;
  this.w8_1 = new Long(-1478467534, -1720727600);
}
protoOf(EmptyList).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtList) : false) {
    tmp = other.j();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptyList).hashCode = function () {
  return 1;
};
protoOf(EmptyList).toString = function () {
  return '[]';
};
protoOf(EmptyList).l = function () {
  return 0;
};
protoOf(EmptyList).j = function () {
  return true;
};
protoOf(EmptyList).x8 = function (element) {
  return false;
};
protoOf(EmptyList).r = function (element) {
  if (!false)
    return false;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.x8(tmp);
};
protoOf(EmptyList).k = function (index) {
  throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
};
protoOf(EmptyList).y8 = function (element) {
  return -1;
};
protoOf(EmptyList).s = function (element) {
  if (!false)
    return -1;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.y8(tmp);
};
protoOf(EmptyList).g = function () {
  return EmptyIterator_instance;
};
protoOf(EmptyList).q = function (index) {
  if (!(index === 0))
    throw IndexOutOfBoundsException_init_$Create$_0('Index: ' + index);
  return EmptyIterator_instance;
};
protoOf(EmptyList).n1 = function (fromIndex, toIndex) {
  if (fromIndex === 0 && toIndex === 0)
    return this;
  throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex);
};
var EmptyList_instance;
function EmptyList_getInstance() {
  if (EmptyList_instance == null)
    new EmptyList();
  return EmptyList_instance;
}
function EmptyIterator() {
}
protoOf(EmptyIterator).h = function () {
  return false;
};
protoOf(EmptyIterator).g3 = function () {
  return false;
};
protoOf(EmptyIterator).h3 = function () {
  return 0;
};
protoOf(EmptyIterator).j3 = function () {
  return -1;
};
protoOf(EmptyIterator).i = function () {
  throw NoSuchElementException_init_$Create$();
};
protoOf(EmptyIterator).i3 = function () {
  throw NoSuchElementException_init_$Create$();
};
var EmptyIterator_instance;
function EmptyIterator_getInstance() {
  return EmptyIterator_instance;
}
function throwCountOverflow() {
  throw ArithmeticException_init_$Create$_0('Count overflow has happened.');
}
function listOfNotNull_0(element) {
  return !(element == null) ? listOf(element) : emptyList();
}
function IndexedValue(index, value) {
  this.z8_1 = index;
  this.a9_1 = value;
}
protoOf(IndexedValue).b9 = function () {
  return this.z8_1;
};
protoOf(IndexedValue).c9 = function () {
  return this.a9_1;
};
protoOf(IndexedValue).toString = function () {
  return 'IndexedValue(index=' + this.z8_1 + ', value=' + toString_0(this.a9_1) + ')';
};
protoOf(IndexedValue).hashCode = function () {
  var result = this.z8_1;
  result = imul_0(result, 31) + (this.a9_1 == null ? 0 : hashCode_0(this.a9_1)) | 0;
  return result;
};
protoOf(IndexedValue).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof IndexedValue))
    return false;
  if (!(this.z8_1 === other.z8_1))
    return false;
  if (!equals(this.a9_1, other.a9_1))
    return false;
  return true;
};
function collectionSizeOrDefault(_this__u8e3s4, default_0) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = _this__u8e3s4.l();
  } else {
    tmp = default_0;
  }
  return tmp;
}
function IndexingIterable(iteratorFactory) {
  this.d9_1 = iteratorFactory;
}
protoOf(IndexingIterable).g = function () {
  return new IndexingIterator(this.d9_1());
};
function IndexingIterator(iterator) {
  this.e9_1 = iterator;
  this.f9_1 = 0;
}
protoOf(IndexingIterator).h = function () {
  return this.e9_1.h();
};
protoOf(IndexingIterator).i = function () {
  var _unary__edvuaz = this.f9_1;
  this.f9_1 = _unary__edvuaz + 1 | 0;
  return new IndexedValue(checkIndexOverflow(_unary__edvuaz), this.e9_1.i());
};
function getOrImplicitDefault(_this__u8e3s4, key) {
  if (isInterface(_this__u8e3s4, MapWithDefault))
    return _this__u8e3s4.g9(key);
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.getOrElseIfMissing' call
    var value = _this__u8e3s4.s1(key);
    if (value == null && !_this__u8e3s4.q1(key)) {
      throw NoSuchElementException_init_$Create$_0('Key ' + toString_0(key) + ' is missing in the map.');
    } else {
      tmp$ret$0 = value;
      break $l$block_0;
    }
  }
  return tmp$ret$0;
}
function MapWithDefault() {
}
function mapOf_0(pairs) {
  return pairs.length > 0 ? toMap_0(pairs, LinkedHashMap_init_$Create$_0(mapCapacity(pairs.length))) : emptyMap();
}
function plus_1(_this__u8e3s4, map) {
  // Inline function 'kotlin.apply' call
  var this_0 = LinkedHashMap_init_$Create$_1(_this__u8e3s4);
  this_0.r4(map);
  return this_0;
}
function toMap(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    var tmp;
    switch (_this__u8e3s4.l()) {
      case 0:
        tmp = emptyMap();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.k(0);
        } else {
          tmp_0 = _this__u8e3s4.g().i();
        }

        tmp = mapOf(tmp_0);
        break;
      default:
        tmp = toMap_1(_this__u8e3s4, LinkedHashMap_init_$Create$_0(mapCapacity(_this__u8e3s4.l())));
        break;
    }
    return tmp;
  }
  return optimizeReadOnlyMap(toMap_1(_this__u8e3s4, LinkedHashMap_init_$Create$()));
}
function getValue(_this__u8e3s4, key) {
  return getOrImplicitDefault(_this__u8e3s4, key);
}
function toMap_0(_this__u8e3s4, destination) {
  // Inline function 'kotlin.apply' call
  putAll(destination, _this__u8e3s4);
  return destination;
}
function emptyMap() {
  var tmp = EmptyMap_getInstance();
  return isInterface(tmp, KtMap) ? tmp : THROW_CCE();
}
function toMap_1(_this__u8e3s4, destination) {
  // Inline function 'kotlin.apply' call
  putAll_0(destination, _this__u8e3s4);
  return destination;
}
function optimizeReadOnlyMap(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.l()) {
    case 0:
      tmp = emptyMap();
      break;
    case 1:
      // Inline function 'kotlin.collections.toSingletonMapOrSelf' call

      tmp = _this__u8e3s4;
      break;
    default:
      tmp = _this__u8e3s4;
      break;
  }
  return tmp;
}
function putAll(_this__u8e3s4, pairs) {
  var inductionVariable = 0;
  var last = pairs.length;
  while (inductionVariable < last) {
    var _destruct__k2r9zo = pairs[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var key = _destruct__k2r9zo.b9();
    var value = _destruct__k2r9zo.c9();
    _this__u8e3s4.b4(key, value);
  }
}
function EmptyMap() {
  EmptyMap_instance = this;
  this.j9_1 = new Long(-888910638, 1920087921);
}
protoOf(EmptyMap).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtMap) : false) {
    tmp = other.j();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptyMap).hashCode = function () {
  return 0;
};
protoOf(EmptyMap).toString = function () {
  return '{}';
};
protoOf(EmptyMap).l = function () {
  return 0;
};
protoOf(EmptyMap).j = function () {
  return true;
};
protoOf(EmptyMap).k9 = function (key) {
  return false;
};
protoOf(EmptyMap).q1 = function (key) {
  if (!true)
    return false;
  return this.k9(key);
};
protoOf(EmptyMap).l9 = function (key) {
  return null;
};
protoOf(EmptyMap).s1 = function (key) {
  if (!true)
    return null;
  return this.l9(key);
};
protoOf(EmptyMap).t1 = function () {
  return EmptySet_getInstance();
};
var EmptyMap_instance;
function EmptyMap_getInstance() {
  if (EmptyMap_instance == null)
    new EmptyMap();
  return EmptyMap_instance;
}
function putAll_0(_this__u8e3s4, pairs) {
  var _iterator__ex2g4s = pairs.g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var key = _destruct__k2r9zo.b9();
    var value = _destruct__k2r9zo.c9();
    _this__u8e3s4.b4(key, value);
  }
}
function hashMapOf(pairs) {
  // Inline function 'kotlin.apply' call
  var this_0 = HashMap_init_$Create$_0(mapCapacity(pairs.length));
  putAll(this_0, pairs);
  return this_0;
}
function removeAll(_this__u8e3s4, predicate) {
  return filterInPlace(_this__u8e3s4, predicate, true);
}
function filterInPlace(_this__u8e3s4, predicate, predicateResultToRemove) {
  if (!isInterface(_this__u8e3s4, RandomAccess)) {
    return filterInPlace_0(isInterface(_this__u8e3s4, MutableIterable) ? _this__u8e3s4 : THROW_CCE(), predicate, predicateResultToRemove);
  }
  var writeIndex = 0;
  var inductionVariable = 0;
  var last = get_lastIndex_2(_this__u8e3s4);
  if (inductionVariable <= last)
    $l$loop: do {
      var readIndex = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var element = _this__u8e3s4.k(readIndex);
      if (predicate(element) === predicateResultToRemove)
        continue $l$loop;
      if (!(writeIndex === readIndex)) {
        _this__u8e3s4.u(writeIndex, element);
      }
      writeIndex = writeIndex + 1 | 0;
    }
     while (!(readIndex === last));
  if (writeIndex < _this__u8e3s4.l()) {
    var inductionVariable_0 = get_lastIndex_2(_this__u8e3s4);
    var last_0 = writeIndex;
    if (last_0 <= inductionVariable_0)
      do {
        var removeIndex = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + -1 | 0;
        _this__u8e3s4.a3(removeIndex);
      }
       while (!(removeIndex === last_0));
    return true;
  } else {
    return false;
  }
}
function filterInPlace_0(_this__u8e3s4, predicate, predicateResultToRemove) {
  var result = false;
  // Inline function 'kotlin.with' call
  var $this$with = _this__u8e3s4.g();
  while ($this$with.h())
    if (predicate($this$with.i()) === predicateResultToRemove) {
      $this$with.u2();
      result = true;
    }
  return result;
}
function addAll(_this__u8e3s4, elements) {
  if (isInterface(elements, Collection))
    return _this__u8e3s4.p(elements);
  else {
    var result = false;
    var _iterator__ex2g4s = elements.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      if (_this__u8e3s4.f(item))
        result = true;
    }
    return result;
  }
}
function convertToListIfNotCollection(_this__u8e3s4) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = _this__u8e3s4;
  } else {
    tmp = toList(_this__u8e3s4);
  }
  return tmp;
}
function IntIterator() {
}
protoOf(IntIterator).i = function () {
  return this.m9();
};
function asReversed(_this__u8e3s4) {
  return new ReversedListReadOnly(_this__u8e3s4);
}
function ReversedListReadOnly$listIterator$1(this$0, $index) {
  this.o9_1 = this$0;
  this.n9_1 = this$0.p9_1.q(reversePositionIndex(this$0, $index));
}
protoOf(ReversedListReadOnly$listIterator$1).h = function () {
  return this.n9_1.g3();
};
protoOf(ReversedListReadOnly$listIterator$1).g3 = function () {
  return this.n9_1.h();
};
protoOf(ReversedListReadOnly$listIterator$1).i = function () {
  return this.n9_1.i3();
};
protoOf(ReversedListReadOnly$listIterator$1).h3 = function () {
  return reverseIteratorIndex(this.o9_1, this.n9_1.j3());
};
protoOf(ReversedListReadOnly$listIterator$1).i3 = function () {
  return this.n9_1.i();
};
protoOf(ReversedListReadOnly$listIterator$1).j3 = function () {
  return reverseIteratorIndex(this.o9_1, this.n9_1.h3());
};
function ReversedListReadOnly(delegate) {
  AbstractList.call(this);
  this.p9_1 = delegate;
}
protoOf(ReversedListReadOnly).l = function () {
  return this.p9_1.l();
};
protoOf(ReversedListReadOnly).k = function (index) {
  return this.p9_1.k(reverseElementIndex(this, index));
};
protoOf(ReversedListReadOnly).g = function () {
  return this.q(0);
};
protoOf(ReversedListReadOnly).q = function (index) {
  return new ReversedListReadOnly$listIterator$1(this, index);
};
function reverseElementIndex(_this__u8e3s4, index) {
  var tmp;
  if (0 <= index ? index <= get_lastIndex_2(_this__u8e3s4) : false) {
    tmp = get_lastIndex_2(_this__u8e3s4) - index | 0;
  } else {
    throw IndexOutOfBoundsException_init_$Create$_0('Element index ' + index + ' must be in range [' + numberRangeToNumber(0, get_lastIndex_2(_this__u8e3s4)).toString() + '].');
  }
  return tmp;
}
function reversePositionIndex(_this__u8e3s4, index) {
  var tmp;
  if (0 <= index ? index <= _this__u8e3s4.l() : false) {
    tmp = _this__u8e3s4.l() - index | 0;
  } else {
    throw IndexOutOfBoundsException_init_$Create$_0('Position index ' + index + ' must be in range [' + numberRangeToNumber(0, _this__u8e3s4.l()).toString() + '].');
  }
  return tmp;
}
function reverseIteratorIndex(_this__u8e3s4, index) {
  return get_lastIndex_2(_this__u8e3s4) - index | 0;
}
function generateSequence(nextFunction) {
  return constrainOnce(new GeneratorSequence(nextFunction, generateSequence$lambda(nextFunction)));
}
function generateSequence_0(seed, nextFunction) {
  var tmp;
  if (seed == null) {
    tmp = EmptySequence_instance;
  } else {
    tmp = new GeneratorSequence(generateSequence$lambda_0(seed), nextFunction);
  }
  return tmp;
}
function constrainOnce(_this__u8e3s4) {
  var tmp;
  if (_this__u8e3s4 instanceof ConstrainedOnceSequence) {
    tmp = _this__u8e3s4;
  } else {
    tmp = new ConstrainedOnceSequence(_this__u8e3s4);
  }
  return tmp;
}
function calcNext($this) {
  $this.q9_1 = $this.r9_1 === -2 ? $this.s9_1.t9_1() : $this.s9_1.u9_1(ensureNotNull($this.q9_1));
  $this.r9_1 = $this.q9_1 == null ? 0 : 1;
}
function GeneratorSequence$iterator$1(this$0) {
  this.s9_1 = this$0;
  this.q9_1 = null;
  this.r9_1 = -2;
}
protoOf(GeneratorSequence$iterator$1).i = function () {
  if (this.r9_1 < 0) {
    calcNext(this);
  }
  if (this.r9_1 === 0)
    throw NoSuchElementException_init_$Create$();
  var tmp = this.q9_1;
  var result = !(tmp == null) ? tmp : THROW_CCE();
  this.r9_1 = -1;
  return result;
};
protoOf(GeneratorSequence$iterator$1).h = function () {
  if (this.r9_1 < 0) {
    calcNext(this);
  }
  return this.r9_1 === 1;
};
function GeneratorSequence(getInitialValue, getNextValue) {
  this.t9_1 = getInitialValue;
  this.u9_1 = getNextValue;
}
protoOf(GeneratorSequence).g = function () {
  return new GeneratorSequence$iterator$1(this);
};
function EmptySequence() {
}
protoOf(EmptySequence).g = function () {
  return EmptyIterator_instance;
};
var EmptySequence_instance;
function EmptySequence_getInstance() {
  return EmptySequence_instance;
}
function generateSequence$lambda($nextFunction) {
  return function (it) {
    return $nextFunction();
  };
}
function generateSequence$lambda_0($seed) {
  return function () {
    return $seed;
  };
}
function setOf_0(elements) {
  return toSet(elements);
}
function EmptySet() {
  EmptySet_instance = this;
  this.v9_1 = new Long(1993859828, 793161749);
}
protoOf(EmptySet).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtSet) : false) {
    tmp = other.j();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptySet).hashCode = function () {
  return 0;
};
protoOf(EmptySet).toString = function () {
  return '[]';
};
protoOf(EmptySet).l = function () {
  return 0;
};
protoOf(EmptySet).j = function () {
  return true;
};
protoOf(EmptySet).x8 = function (element) {
  return false;
};
protoOf(EmptySet).r = function (element) {
  if (!false)
    return false;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.x8(tmp);
};
protoOf(EmptySet).w9 = function (elements) {
  return elements.j();
};
protoOf(EmptySet).m1 = function (elements) {
  return this.w9(elements);
};
protoOf(EmptySet).g = function () {
  return EmptyIterator_instance;
};
var EmptySet_instance;
function EmptySet_getInstance() {
  if (EmptySet_instance == null)
    new EmptySet();
  return EmptySet_instance;
}
function emptySet() {
  return EmptySet_getInstance();
}
function hashSetOf(elements) {
  return toCollection(elements, HashSet_init_$Create$_0(mapCapacity(elements.length)));
}
function optimizeReadOnlySet(_this__u8e3s4) {
  switch (_this__u8e3s4.l()) {
    case 0:
      return emptySet();
    case 1:
      return setOf(_this__u8e3s4.g().i());
    default:
      return _this__u8e3s4;
  }
}
function checkWindowSizeStep(size, step) {
  // Inline function 'kotlin.require' call
  if (!(size > 0 && step > 0)) {
    var message = !(size === step) ? 'Both size ' + size + ' and step ' + step + ' must be greater than zero.' : 'size ' + size + ' must be greater than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
function compareValues(a, b) {
  if (a == null)
    return b == null ? 0 : -1;
  if (b == null)
    return 1;
  return compareTo((!(a == null) ? isComparable(a) : false) ? a : THROW_CCE(), b);
}
function compareBy(selectors) {
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.require' call
  if (!(selectors.length > 0)) {
    var message = 'Failed requirement.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var tmp = compareBy$lambda(selectors);
  return new sam$kotlin_Comparator$0_0(tmp);
}
function compareValuesByImpl(a, b, selectors) {
  var inductionVariable = 0;
  var last = selectors.length;
  while (inductionVariable < last) {
    var fn = selectors[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var v1 = fn(a);
    var v2 = fn(b);
    var diff = compareValues(v1, v2);
    if (!(diff === 0))
      return diff;
  }
  return 0;
}
function sam$kotlin_Comparator$0_0(function_0) {
  this.x9_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_0).c8 = function (a, b) {
  return this.x9_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
  return this.c8(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).e2 = function () {
  return this.x9_1;
};
protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.e2(), other.e2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_0).hashCode = function () {
  return hashCode_0(this.e2());
};
function compareBy$lambda($selectors) {
  return function (a, b) {
    return compareValuesByImpl(a, b, $selectors);
  };
}
function EnumEntriesList(entries) {
  AbstractList.call(this);
  this.y9_1 = entries;
}
protoOf(EnumEntriesList).l = function () {
  return this.y9_1.length;
};
protoOf(EnumEntriesList).k = function (index) {
  Companion_instance_5.p3(index, this.y9_1.length);
  return this.y9_1[index];
};
protoOf(EnumEntriesList).z9 = function (element) {
  if (element === null)
    return false;
  var target = getOrNull(this.y9_1, element.v1_1);
  return target === element;
};
protoOf(EnumEntriesList).r = function (element) {
  if (!(element instanceof Enum))
    return false;
  return this.z9(element instanceof Enum ? element : THROW_CCE());
};
protoOf(EnumEntriesList).aa = function (element) {
  if (element === null)
    return -1;
  var ordinal = element.v1_1;
  var target = getOrNull(this.y9_1, ordinal);
  return target === element ? ordinal : -1;
};
protoOf(EnumEntriesList).s = function (element) {
  if (!(element instanceof Enum))
    return -1;
  return this.aa(element instanceof Enum ? element : THROW_CCE());
};
function enumEntries(entries) {
  return new EnumEntriesList(entries);
}
function getProgressionLastElement(start, end, step) {
  var tmp;
  if (step > 0) {
    tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
  } else if (step < 0) {
    tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
  } else {
    throw IllegalArgumentException_init_$Create$_0('Step is zero.');
  }
  return tmp;
}
function differenceModulo(a, b, c) {
  return mod(mod(a, c) - mod(b, c) | 0, c);
}
function mod(a, b) {
  var mod = a % b | 0;
  return mod >= 0 ? mod : mod + b | 0;
}
function Default() {
  Default_instance = this;
  Random.call(this);
  this.ba_1 = defaultPlatformRandom();
}
protoOf(Default).ca = function (bitCount) {
  return this.ba_1.ca(bitCount);
};
protoOf(Default).m9 = function () {
  return this.ba_1.m9();
};
protoOf(Default).t = function (until) {
  return this.ba_1.t(until);
};
protoOf(Default).da = function (from, until) {
  return this.ba_1.da(from, until);
};
protoOf(Default).ea = function () {
  return this.ba_1.ea();
};
protoOf(Default).fa = function (from, until) {
  return this.ba_1.fa(from, until);
};
var Default_instance;
function Default_getInstance() {
  if (Default_instance == null)
    new Default();
  return Default_instance;
}
function Random() {
  Default_getInstance();
}
protoOf(Random).m9 = function () {
  return this.ca(32);
};
protoOf(Random).t = function (until) {
  return this.da(0, until);
};
protoOf(Random).da = function (from, until) {
  checkRangeBounds(from, until);
  var n = until - from | 0;
  if (n > 0 || n === -2147483648) {
    var tmp;
    if ((n & (-n | 0)) === n) {
      var bitCount = fastLog2(n);
      tmp = this.ca(bitCount);
    } else {
      var v;
      do {
        var bits = this.m9() >>> 1 | 0;
        v = bits % n | 0;
      }
       while (((bits - v | 0) + (n - 1 | 0) | 0) < 0);
      tmp = v;
    }
    var rnd = tmp;
    return from + rnd | 0;
  } else {
    while (true) {
      var rnd_0 = this.m9();
      if (from <= rnd_0 ? rnd_0 < until : false)
        return rnd_0;
    }
  }
};
protoOf(Random).ea = function () {
  return doubleFromParts(this.ca(26), this.ca(27));
};
protoOf(Random).fa = function (from, until) {
  checkRangeBounds_0(from, until);
  var size = until - from;
  var tmp;
  if (isInfinite(size) && isFinite(from) && isFinite(until)) {
    var r1 = this.ea() * (until / 2 - from / 2);
    tmp = from + r1 + r1;
  } else {
    tmp = from + this.ea() * size;
  }
  var r = tmp;
  return r >= until ? nextDown(until) : r;
};
function checkRangeBounds(from, until) {
  // Inline function 'kotlin.require' call
  if (!(until > from)) {
    var message = boundsErrorMessage(from, until);
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return Unit_instance;
}
function fastLog2(value) {
  // Inline function 'kotlin.countLeadingZeroBits' call
  return 31 - clz32(value) | 0;
}
function checkRangeBounds_0(from, until) {
  // Inline function 'kotlin.require' call
  if (!(until > from)) {
    var message = boundsErrorMessage(from, until);
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return Unit_instance;
}
function boundsErrorMessage(from, until) {
  return 'Random range is empty: [' + toString_1(from) + ', ' + toString_1(until) + ').';
}
function Random_0(seed) {
  return XorWowRandom_init_$Create$(seed, seed >> 31);
}
function takeUpperBits(_this__u8e3s4, bitCount) {
  return (_this__u8e3s4 >>> (32 - bitCount | 0) | 0) & (-bitCount | 0) >> 31;
}
function XorWowRandom_init_$Init$(seed1, seed2, $this) {
  XorWowRandom.call($this, seed1, seed2, 0, 0, ~seed1, seed1 << 10 ^ (seed2 >>> 4 | 0));
  return $this;
}
function XorWowRandom_init_$Create$(seed1, seed2) {
  return XorWowRandom_init_$Init$(seed1, seed2, objectCreate(protoOf(XorWowRandom)));
}
function checkInvariants($this) {
  // Inline function 'kotlin.require' call
  if (!!(($this.ga_1 | $this.ha_1 | $this.ia_1 | $this.ja_1 | $this.ka_1) === 0)) {
    var message = 'Initial state must have at least one non-zero element.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
function Companion_9() {
  Companion_instance_9 = this;
  this.ma_1 = new Long(0, 0);
}
var Companion_instance_9;
function Companion_getInstance_9() {
  if (Companion_instance_9 == null) {
    Default_getInstance();
    new Companion_9();
  }
  return Companion_instance_9;
}
function XorWowRandom(x, y, z, w, v, addend) {
  Companion_getInstance_9();
  Random.call(this);
  this.ga_1 = x;
  this.ha_1 = y;
  this.ia_1 = z;
  this.ja_1 = w;
  this.ka_1 = v;
  this.la_1 = addend;
  checkInvariants(this);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 64)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      this.m9();
    }
     while (inductionVariable < 64);
}
protoOf(XorWowRandom).m9 = function () {
  var t = this.ga_1;
  t = t ^ (t >>> 2 | 0);
  this.ga_1 = this.ha_1;
  this.ha_1 = this.ia_1;
  this.ia_1 = this.ja_1;
  var v0 = this.ka_1;
  this.ja_1 = v0;
  t = t ^ t << 1 ^ v0 ^ v0 << 4;
  this.ka_1 = t;
  this.la_1 = this.la_1 + 362437 | 0;
  return t + this.la_1 | 0;
};
protoOf(XorWowRandom).ca = function (bitCount) {
  return takeUpperBits(this.m9(), bitCount);
};
function Companion_10() {
  Companion_instance_10 = this;
  this.v_1 = new IntRange(1, 0);
}
var Companion_instance_10;
function Companion_getInstance_10() {
  if (Companion_instance_10 == null) {
    Companion_instance_11;
    new Companion_10();
  }
  return Companion_instance_10;
}
function IntRange(start, endInclusive) {
  Companion_getInstance_10();
  IntProgression.call(this, start, endInclusive, 1);
}
protoOf(IntRange).qa = function () {
  return this.ra_1;
};
protoOf(IntRange).ua = function () {
  return this.sa_1;
};
protoOf(IntRange).j = function () {
  return this.ra_1 > this.sa_1;
};
protoOf(IntRange).equals = function (other) {
  var tmp;
  if (other instanceof IntRange) {
    tmp = this.j() && other.j() || (this.ra_1 === other.ra_1 && this.sa_1 === other.sa_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntRange).hashCode = function () {
  return this.j() ? -1 : imul_0(31, this.ra_1) + this.sa_1 | 0;
};
protoOf(IntRange).toString = function () {
  return '' + this.ra_1 + '..' + this.sa_1;
};
function IntProgressionIterator(first, last, step) {
  IntIterator.call(this);
  this.va_1 = step;
  this.wa_1 = last;
  this.xa_1 = this.va_1 > 0 ? first <= last : first >= last;
  this.ya_1 = this.xa_1 ? first : this.wa_1;
}
protoOf(IntProgressionIterator).h = function () {
  return this.xa_1;
};
protoOf(IntProgressionIterator).m9 = function () {
  var value = this.ya_1;
  if (value === this.wa_1) {
    if (!this.xa_1)
      throw NoSuchElementException_init_$Create$();
    this.xa_1 = false;
  } else {
    this.ya_1 = this.ya_1 + this.va_1 | 0;
  }
  return value;
};
function Companion_11() {
}
protoOf(Companion_11).w = function (rangeStart, rangeEnd, step) {
  return new IntProgression(rangeStart, rangeEnd, step);
};
var Companion_instance_11;
function Companion_getInstance_11() {
  return Companion_instance_11;
}
function IntProgression(start, endInclusive, step) {
  if (step === 0)
    throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
  if (step === -2147483648)
    throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
  this.ra_1 = start;
  this.sa_1 = getProgressionLastElement(start, endInclusive, step);
  this.ta_1 = step;
}
protoOf(IntProgression).g = function () {
  return new IntProgressionIterator(this.ra_1, this.sa_1, this.ta_1);
};
protoOf(IntProgression).j = function () {
  return this.ta_1 > 0 ? this.ra_1 > this.sa_1 : this.ra_1 < this.sa_1;
};
protoOf(IntProgression).equals = function (other) {
  var tmp;
  if (other instanceof IntProgression) {
    tmp = this.j() && other.j() || (this.ra_1 === other.ra_1 && this.sa_1 === other.sa_1 && this.ta_1 === other.ta_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntProgression).hashCode = function () {
  return this.j() ? -1 : imul_0(31, imul_0(31, this.ra_1) + this.sa_1 | 0) + this.ta_1 | 0;
};
protoOf(IntProgression).toString = function () {
  return this.ta_1 > 0 ? '' + this.ra_1 + '..' + this.sa_1 + ' step ' + this.ta_1 : '' + this.ra_1 + ' downTo ' + this.sa_1 + ' step ' + (-this.ta_1 | 0);
};
function appendElement(_this__u8e3s4, element, transform) {
  if (!(transform == null))
    _this__u8e3s4.e(transform(element));
  else {
    if (element == null ? true : isCharSequence(element))
      _this__u8e3s4.e(element);
    else {
      if (element instanceof Char)
        _this__u8e3s4.g7(element.a1_1);
      else {
        _this__u8e3s4.e(toString_1(element));
      }
    }
  }
}
function equals_0(_this__u8e3s4, other, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  if (_this__u8e3s4 === other)
    return true;
  if (!ignoreCase)
    return false;
  var thisUpper = uppercaseChar(_this__u8e3s4);
  var otherUpper = uppercaseChar(other);
  var tmp;
  if (thisUpper === otherUpper) {
    tmp = true;
  } else {
    // Inline function 'kotlin.text.lowercaseChar' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$1 = toString(thisUpper).toLowerCase();
    var tmp_0 = charCodeAt(tmp$ret$1, 0);
    // Inline function 'kotlin.text.lowercaseChar' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$5 = toString(otherUpper).toLowerCase();
    tmp = tmp_0 === charCodeAt(tmp$ret$5, 0);
  }
  return tmp;
}
function toIntOrNull(_this__u8e3s4) {
  return toIntOrNull_0(_this__u8e3s4, 10);
}
function toIntOrNull_0(_this__u8e3s4, radix) {
  checkRadix(radix);
  var length = _this__u8e3s4.length;
  if (length === 0)
    return null;
  var start;
  var isNegative;
  var limit;
  var firstChar = charCodeAt(_this__u8e3s4, 0);
  if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
    if (length === 1)
      return null;
    start = 1;
    if (firstChar === _Char___init__impl__6a9atx(45)) {
      isNegative = true;
      limit = -2147483648;
    } else if (firstChar === _Char___init__impl__6a9atx(43)) {
      isNegative = false;
      limit = -2147483647;
    } else
      return null;
  } else {
    start = 0;
    isNegative = false;
    limit = -2147483647;
  }
  var limitForMaxRadix = -59652323;
  var limitBeforeMul = limitForMaxRadix;
  var result = 0;
  var inductionVariable = start;
  if (inductionVariable < length)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
      if (digit < 0)
        return null;
      if (result < limitBeforeMul) {
        if (limitBeforeMul === limitForMaxRadix) {
          limitBeforeMul = limit / radix | 0;
          if (result < limitBeforeMul) {
            return null;
          }
        } else {
          return null;
        }
      }
      result = imul_0(result, radix);
      if (result < (limit + digit | 0))
        return null;
      result = result - digit | 0;
    }
     while (inductionVariable < length);
  return isNegative ? result : -result | 0;
}
function lines(_this__u8e3s4) {
  return toList_0(lineSequence(_this__u8e3s4));
}
function split(_this__u8e3s4, delimiters, ignoreCase, limit) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  limit = limit === VOID ? 0 : limit;
  if (delimiters.length === 1) {
    var delimiter = delimiters[0];
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(delimiter) > 0) {
      return split_0(_this__u8e3s4, delimiter, ignoreCase, limit);
    }
  }
  // Inline function 'kotlin.collections.map' call
  var this_0 = asIterable(rangesDelimitedBy(_this__u8e3s4, delimiters, VOID, ignoreCase, limit));
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$3 = substring_1(_this__u8e3s4, item);
    destination.f(tmp$ret$3);
  }
  return destination;
}
function padStart(_this__u8e3s4, length, padChar) {
  padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
  return toString_1(padStart_0(isCharSequence(_this__u8e3s4) ? _this__u8e3s4 : THROW_CCE(), length, padChar));
}
function trim(_this__u8e3s4) {
  // Inline function 'kotlin.text.trim' call
  var startIndex = 0;
  var endIndex = charSequenceLength(_this__u8e3s4) - 1 | 0;
  var startFound = false;
  $l$loop: while (startIndex <= endIndex) {
    var index = !startFound ? startIndex : endIndex;
    var p0 = charSequenceGet(_this__u8e3s4, index);
    var match = isWhitespace(p0);
    if (!startFound) {
      if (!match)
        startFound = true;
      else
        startIndex = startIndex + 1 | 0;
    } else {
      if (!match)
        break $l$loop;
      else
        endIndex = endIndex - 1 | 0;
    }
  }
  return charSequenceSubSequence(_this__u8e3s4, startIndex, endIndex + 1 | 0);
}
function lineSequence(_this__u8e3s4) {
  // Inline function 'kotlin.sequences.Sequence' call
  return new lineSequence$$inlined$Sequence$1(_this__u8e3s4);
}
function split_0(_this__u8e3s4, delimiter, ignoreCase, limit) {
  requireNonNegativeLimit(limit);
  var currentOffset = 0;
  var nextIndex = indexOf_1(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
  if (nextIndex === -1 || limit === 1) {
    return listOf(toString_1(_this__u8e3s4));
  }
  var isLimited = limit > 0;
  var result = ArrayList_init_$Create$_0(isLimited ? coerceAtMost(limit, 10) : 10);
  $l$loop: do {
    var tmp2 = currentOffset;
    // Inline function 'kotlin.text.substring' call
    var endIndex = nextIndex;
    var tmp$ret$0 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex));
    result.f(tmp$ret$0);
    currentOffset = nextIndex + delimiter.length | 0;
    if (isLimited && result.l() === (limit - 1 | 0))
      break $l$loop;
    nextIndex = indexOf_1(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
  }
   while (!(nextIndex === -1));
  var tmp2_0 = currentOffset;
  // Inline function 'kotlin.text.substring' call
  var endIndex_0 = charSequenceLength(_this__u8e3s4);
  var tmp$ret$1 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2_0, endIndex_0));
  result.f(tmp$ret$1);
  return result;
}
function rangesDelimitedBy(_this__u8e3s4, delimiters, startIndex, ignoreCase, limit) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  limit = limit === VOID ? 0 : limit;
  requireNonNegativeLimit(limit);
  var delimitersList = asList(delimiters);
  return new DelimitedRangesSequence(_this__u8e3s4, startIndex, limit, rangesDelimitedBy$lambda(delimitersList, ignoreCase));
}
function substring_1(_this__u8e3s4, range) {
  return toString_1(charSequenceSubSequence(_this__u8e3s4, range.qa(), range.ua() + 1 | 0));
}
function padStart_0(_this__u8e3s4, length, padChar) {
  padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
  if (length < 0)
    throw IllegalArgumentException_init_$Create$_0('Desired length ' + length + ' is less than zero.');
  if (length <= charSequenceLength(_this__u8e3s4))
    return charSequenceSubSequence(_this__u8e3s4, 0, charSequenceLength(_this__u8e3s4));
  var sb = StringBuilder_init_$Create$(length);
  var inductionVariable = 1;
  var last = length - charSequenceLength(_this__u8e3s4) | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      sb.g7(padChar);
    }
     while (!(i === last));
  sb.e(_this__u8e3s4);
  return sb;
}
function State() {
  this.za_1 = 0;
  this.ab_1 = 1;
  this.bb_1 = 2;
}
var State_instance;
function State_getInstance() {
  return State_instance;
}
function LinesIterator(string) {
  this.cb_1 = string;
  this.db_1 = 0;
  this.eb_1 = 0;
  this.fb_1 = 0;
  this.gb_1 = 0;
}
protoOf(LinesIterator).h = function () {
  if (!(this.db_1 === 0)) {
    return this.db_1 === 1;
  }
  if (this.gb_1 < 0) {
    this.db_1 = 2;
    return false;
  }
  var _delimiterLength = -1;
  var _delimiterStartIndex = charSequenceLength(this.cb_1);
  var inductionVariable = this.eb_1;
  var last = charSequenceLength(this.cb_1);
  if (inductionVariable < last)
    $l$loop: do {
      var idx = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var c = charSequenceGet(this.cb_1, idx);
      if (c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13)) {
        _delimiterLength = c === _Char___init__impl__6a9atx(13) && (idx + 1 | 0) < charSequenceLength(this.cb_1) && charSequenceGet(this.cb_1, idx + 1 | 0) === _Char___init__impl__6a9atx(10) ? 2 : 1;
        _delimiterStartIndex = idx;
        break $l$loop;
      }
    }
     while (inductionVariable < last);
  this.db_1 = 1;
  this.gb_1 = _delimiterLength;
  this.fb_1 = _delimiterStartIndex;
  return true;
};
protoOf(LinesIterator).i = function () {
  if (!this.h()) {
    throw NoSuchElementException_init_$Create$();
  }
  this.db_1 = 0;
  var lastIndex = this.fb_1;
  var firstIndex = this.eb_1;
  this.eb_1 = this.fb_1 + this.gb_1 | 0;
  // Inline function 'kotlin.text.substring' call
  var this_0 = this.cb_1;
  return toString_1(charSequenceSubSequence(this_0, firstIndex, lastIndex));
};
function requireNonNegativeLimit(limit) {
  // Inline function 'kotlin.require' call
  if (!(limit >= 0)) {
    var message = 'Limit must be non-negative, but was ' + limit;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return Unit_instance;
}
function indexOf_1(_this__u8e3s4, string, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (ignoreCase) {
    tmp_0 = true;
  } else {
    tmp_0 = !(typeof _this__u8e3s4 === 'string');
  }
  if (tmp_0) {
    tmp = indexOf_2(_this__u8e3s4, string, startIndex, charSequenceLength(_this__u8e3s4), ignoreCase);
  } else {
    // Inline function 'kotlin.text.nativeIndexOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.indexOf(string, startIndex);
  }
  return tmp;
}
function calcNext_0($this) {
  if ($this.jb_1 < 0) {
    $this.hb_1 = 0;
    $this.kb_1 = null;
  } else {
    var tmp;
    var tmp_0;
    if ($this.mb_1.pb_1 > 0) {
      $this.lb_1 = $this.lb_1 + 1 | 0;
      tmp_0 = $this.lb_1 >= $this.mb_1.pb_1;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = $this.jb_1 > charSequenceLength($this.mb_1.nb_1);
    }
    if (tmp) {
      $this.kb_1 = numberRangeToNumber($this.ib_1, get_lastIndex_3($this.mb_1.nb_1));
      $this.jb_1 = -1;
    } else {
      var match = $this.mb_1.qb_1($this.mb_1.nb_1, $this.jb_1);
      if (match == null) {
        $this.kb_1 = numberRangeToNumber($this.ib_1, get_lastIndex_3($this.mb_1.nb_1));
        $this.jb_1 = -1;
      } else {
        var index = match.b9();
        var length = match.c9();
        $this.kb_1 = until($this.ib_1, index);
        $this.ib_1 = index + length | 0;
        $this.jb_1 = $this.ib_1 + (length === 0 ? 1 : 0) | 0;
      }
    }
    $this.hb_1 = 1;
  }
}
function DelimitedRangesSequence$iterator$1(this$0) {
  this.mb_1 = this$0;
  this.hb_1 = -1;
  this.ib_1 = coerceIn_0(this$0.ob_1, 0, charSequenceLength(this$0.nb_1));
  this.jb_1 = this.ib_1;
  this.kb_1 = null;
  this.lb_1 = 0;
}
protoOf(DelimitedRangesSequence$iterator$1).i = function () {
  if (this.hb_1 === -1) {
    calcNext_0(this);
  }
  if (this.hb_1 === 0)
    throw NoSuchElementException_init_$Create$();
  var tmp = this.kb_1;
  var result = tmp instanceof IntRange ? tmp : THROW_CCE();
  this.kb_1 = null;
  this.hb_1 = -1;
  return result;
};
protoOf(DelimitedRangesSequence$iterator$1).h = function () {
  if (this.hb_1 === -1) {
    calcNext_0(this);
  }
  return this.hb_1 === 1;
};
function DelimitedRangesSequence(input, startIndex, limit, getNextMatch) {
  this.nb_1 = input;
  this.ob_1 = startIndex;
  this.pb_1 = limit;
  this.qb_1 = getNextMatch;
}
protoOf(DelimitedRangesSequence).g = function () {
  return new DelimitedRangesSequence$iterator$1(this);
};
function findAnyOf(_this__u8e3s4, strings, startIndex, ignoreCase, last) {
  if (!ignoreCase && strings.l() === 1) {
    var string = single_0(strings);
    var index = !last ? indexOf_1(_this__u8e3s4, string, startIndex) : lastIndexOf(_this__u8e3s4, string, startIndex);
    return index < 0 ? null : to(index, string);
  }
  var indices = !last ? numberRangeToNumber(coerceAtLeast(startIndex, 0), charSequenceLength(_this__u8e3s4)) : downTo(coerceAtMost(startIndex, get_lastIndex_3(_this__u8e3s4)), 0);
  if (typeof _this__u8e3s4 === 'string') {
    var inductionVariable = indices.ra_1;
    var last_0 = indices.sa_1;
    var step = indices.ta_1;
    if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
      do {
        var index_0 = inductionVariable;
        inductionVariable = inductionVariable + step | 0;
        var tmp$ret$0;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s = strings.g();
          while (_iterator__ex2g4s.h()) {
            var element = _iterator__ex2g4s.i();
            if (regionMatches(element, 0, _this__u8e3s4, index_0, element.length, ignoreCase)) {
              tmp$ret$0 = element;
              break $l$block;
            }
          }
          tmp$ret$0 = null;
        }
        var matchingString = tmp$ret$0;
        if (!(matchingString == null))
          return to(index_0, matchingString);
      }
       while (!(index_0 === last_0));
  } else {
    var inductionVariable_0 = indices.ra_1;
    var last_1 = indices.sa_1;
    var step_0 = indices.ta_1;
    if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
      do {
        var index_1 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + step_0 | 0;
        var tmp$ret$2;
        $l$block_0: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s_0 = strings.g();
          while (_iterator__ex2g4s_0.h()) {
            var element_0 = _iterator__ex2g4s_0.i();
            if (regionMatchesImpl(element_0, 0, _this__u8e3s4, index_1, element_0.length, ignoreCase)) {
              tmp$ret$2 = element_0;
              break $l$block_0;
            }
          }
          tmp$ret$2 = null;
        }
        var matchingString_0 = tmp$ret$2;
        if (!(matchingString_0 == null))
          return to(index_1, matchingString_0);
      }
       while (!(index_1 === last_1));
  }
  return null;
}
function indexOf_2(_this__u8e3s4, other, startIndex, endIndex, ignoreCase, last) {
  last = last === VOID ? false : last;
  var indices = !last ? numberRangeToNumber(coerceAtLeast(startIndex, 0), coerceAtMost(endIndex, charSequenceLength(_this__u8e3s4))) : downTo(coerceAtMost(startIndex, get_lastIndex_3(_this__u8e3s4)), coerceAtLeast(endIndex, 0));
  var tmp;
  if (typeof _this__u8e3s4 === 'string') {
    tmp = typeof other === 'string';
  } else {
    tmp = false;
  }
  if (tmp) {
    var inductionVariable = indices.ra_1;
    var last_0 = indices.sa_1;
    var step = indices.ta_1;
    if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + step | 0;
        if (regionMatches(other, 0, _this__u8e3s4, index, other.length, ignoreCase))
          return index;
      }
       while (!(index === last_0));
  } else {
    var inductionVariable_0 = indices.ra_1;
    var last_1 = indices.sa_1;
    var step_0 = indices.ta_1;
    if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + step_0 | 0;
        if (regionMatchesImpl(other, 0, _this__u8e3s4, index_0, charSequenceLength(other), ignoreCase))
          return index_0;
      }
       while (!(index_0 === last_1));
  }
  return -1;
}
function get_lastIndex_3(_this__u8e3s4) {
  return charSequenceLength(_this__u8e3s4) - 1 | 0;
}
function lastIndexOf(_this__u8e3s4, string, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? get_lastIndex_3(_this__u8e3s4) : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (ignoreCase) {
    tmp_0 = true;
  } else {
    tmp_0 = !(typeof _this__u8e3s4 === 'string');
  }
  if (tmp_0) {
    tmp = indexOf_2(_this__u8e3s4, string, startIndex, 0, ignoreCase, true);
  } else {
    // Inline function 'kotlin.text.nativeLastIndexOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.lastIndexOf(string, startIndex);
  }
  return tmp;
}
function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
  if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) {
    return false;
  }
  var inductionVariable = 0;
  if (inductionVariable < length)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!equals_0(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase))
        return false;
    }
     while (inductionVariable < length);
  return true;
}
function endsWith(_this__u8e3s4, char, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  return charSequenceLength(_this__u8e3s4) > 0 && equals_0(charSequenceGet(_this__u8e3s4, get_lastIndex_3(_this__u8e3s4)), char, ignoreCase);
}
function contains_0(_this__u8e3s4, char, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  return indexOf_3(_this__u8e3s4, char, VOID, ignoreCase) >= 0;
}
function indexOf_3(_this__u8e3s4, char, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (ignoreCase) {
    tmp_0 = true;
  } else {
    tmp_0 = !(typeof _this__u8e3s4 === 'string');
  }
  if (tmp_0) {
    // Inline function 'kotlin.charArrayOf' call
    var tmp$ret$0 = charArrayOf([char]);
    tmp = indexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
  } else {
    // Inline function 'kotlin.text.nativeIndexOf' call
    // Inline function 'kotlin.text.nativeIndexOf' call
    var str = toString(char);
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.indexOf(str, startIndex);
  }
  return tmp;
}
function indexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  if (!ignoreCase && chars.length === 1) {
    tmp = typeof _this__u8e3s4 === 'string';
  } else {
    tmp = false;
  }
  if (tmp) {
    var char = single(chars);
    // Inline function 'kotlin.text.nativeIndexOf' call
    // Inline function 'kotlin.text.nativeIndexOf' call
    var str = toString(char);
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.indexOf(str, startIndex);
  }
  var inductionVariable = coerceAtLeast(startIndex, 0);
  var last = get_lastIndex_3(_this__u8e3s4);
  if (inductionVariable <= last)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var charAtIndex = charSequenceGet(_this__u8e3s4, index);
      var tmp$ret$3;
      $l$block: {
        // Inline function 'kotlin.collections.any' call
        var inductionVariable_0 = 0;
        var last_0 = chars.length;
        while (inductionVariable_0 < last_0) {
          var element = chars[inductionVariable_0];
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals_0(element, charAtIndex, ignoreCase)) {
            tmp$ret$3 = true;
            break $l$block;
          }
        }
        tmp$ret$3 = false;
      }
      if (tmp$ret$3)
        return index;
    }
     while (!(index === last));
  return -1;
}
function lineSequence$$inlined$Sequence$1($this_lineSequence) {
  this.rb_1 = $this_lineSequence;
}
protoOf(lineSequence$$inlined$Sequence$1).g = function () {
  return new LinesIterator(this.rb_1);
};
function rangesDelimitedBy$lambda($delimitersList, $ignoreCase) {
  return function ($this$DelimitedRangesSequence, currentIndex) {
    var tmp0_safe_receiver = findAnyOf($this$DelimitedRangesSequence, $delimitersList, currentIndex, $ignoreCase, false);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = to(tmp0_safe_receiver.h9_1, tmp0_safe_receiver.i9_1.length);
    }
    return tmp;
  };
}
function UnsafeLazyImpl(initializer) {
  this.sb_1 = initializer;
  this.tb_1 = UNINITIALIZED_VALUE_instance;
}
protoOf(UnsafeLazyImpl).p1 = function () {
  if (this.tb_1 === UNINITIALIZED_VALUE_instance) {
    this.tb_1 = ensureNotNull(this.sb_1)();
    this.sb_1 = null;
  }
  return this.tb_1;
};
protoOf(UnsafeLazyImpl).ub = function () {
  return !(this.tb_1 === UNINITIALIZED_VALUE_instance);
};
protoOf(UnsafeLazyImpl).toString = function () {
  return this.ub() ? toString_0(this.p1()) : 'Lazy value not initialized yet.';
};
function UNINITIALIZED_VALUE() {
}
var UNINITIALIZED_VALUE_instance;
function UNINITIALIZED_VALUE_getInstance() {
  return UNINITIALIZED_VALUE_instance;
}
function Pair(first, second) {
  this.h9_1 = first;
  this.i9_1 = second;
}
protoOf(Pair).toString = function () {
  return '(' + toString_0(this.h9_1) + ', ' + toString_0(this.i9_1) + ')';
};
protoOf(Pair).b9 = function () {
  return this.h9_1;
};
protoOf(Pair).c9 = function () {
  return this.i9_1;
};
protoOf(Pair).hashCode = function () {
  var result = this.h9_1 == null ? 0 : hashCode_0(this.h9_1);
  result = imul_0(result, 31) + (this.i9_1 == null ? 0 : hashCode_0(this.i9_1)) | 0;
  return result;
};
protoOf(Pair).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Pair))
    return false;
  if (!equals(this.h9_1, other.h9_1))
    return false;
  if (!equals(this.i9_1, other.i9_1))
    return false;
  return true;
};
function to(_this__u8e3s4, that) {
  return new Pair(_this__u8e3s4, that);
}
function Triple(first, second, third) {
  this.vb_1 = first;
  this.wb_1 = second;
  this.xb_1 = third;
}
protoOf(Triple).toString = function () {
  return '(' + toString_0(this.vb_1) + ', ' + toString_0(this.wb_1) + ', ' + toString_0(this.xb_1) + ')';
};
protoOf(Triple).b9 = function () {
  return this.vb_1;
};
protoOf(Triple).c9 = function () {
  return this.wb_1;
};
protoOf(Triple).yb = function () {
  return this.xb_1;
};
protoOf(Triple).hashCode = function () {
  var result = this.vb_1 == null ? 0 : hashCode_0(this.vb_1);
  result = imul_0(result, 31) + (this.wb_1 == null ? 0 : hashCode_0(this.wb_1)) | 0;
  result = imul_0(result, 31) + (this.xb_1 == null ? 0 : hashCode_0(this.xb_1)) | 0;
  return result;
};
protoOf(Triple).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Triple))
    return false;
  if (!equals(this.vb_1, other.vb_1))
    return false;
  if (!equals(this.wb_1, other.wb_1))
    return false;
  if (!equals(this.xb_1, other.xb_1))
    return false;
  return true;
};
function _UShort___init__impl__jigrne(data) {
  return data;
}
function _UShort___get_data__impl__g0245($this) {
  return $this;
}
function BitWriter() {
  var tmp = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp.zb_1 = ArrayList_init_$Create$();
}
protoOf(BitWriter).l = function () {
  return this.zb_1.l();
};
protoOf(BitWriter).ac = function (value, width) {
  var inductionVariable = width - 1 | 0;
  if (0 <= inductionVariable)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + -1 | 0;
      var tmp0 = this.zb_1;
      // Inline function 'kotlin.collections.plusAssign' call
      var element = (value >> i & 1) === 1;
      tmp0.f(element);
    }
     while (0 <= inductionVariable);
};
protoOf(BitWriter).bc = function () {
  var tmp = 0;
  var tmp_0 = (this.zb_1.l() + 7 | 0) / 8 | 0;
  var tmp_1 = new Int8Array(tmp_0);
  while (tmp < tmp_0) {
    var tmp_2 = tmp;
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 0;
    var progression = numberRangeToNumber(0, 7);
    var inductionVariable = progression.ra_1;
    var last = progression.sa_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0 = accumulator;
        var i = element;
        var tmp_3 = imul_0(tmp0, 2);
        var tmp_4;
        var tmp0_0 = this.zb_1;
        // Inline function 'kotlin.collections.getOrElse' call
        var index = imul_0(tmp_2, 8) + i | 0;
        var tmp_5;
        if (0 <= index ? index < tmp0_0.l() : false) {
          tmp_5 = tmp0_0.k(index);
        } else {
          tmp_5 = false;
        }
        if (tmp_5) {
          tmp_4 = 1;
        } else {
          tmp_4 = 0;
        }
        accumulator = tmp_3 + tmp_4 | 0;
      }
       while (!(element === last));
    var tmp$ret$1 = accumulator;
    tmp_1[tmp_2] = toByte(tmp$ret$1);
    tmp = tmp + 1 | 0;
  }
  return tmp_1;
};
function BitReader(bytes) {
  this.cc_1 = bytes;
  this.dc_1 = 0;
}
protoOf(BitReader).ec = function (width) {
  // Inline function 'kotlin.require' call
  if (!((this.dc_1 + width | 0) <= imul_0(this.cc_1.length, 8))) {
    var message = 'ran out of bits';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var value = 0;
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < width)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      value = imul_0(value, 2) + (this.cc_1[this.dc_1 / 8 | 0] >> (7 - (this.dc_1 % 8 | 0) | 0) & 1) | 0;
      this.dc_1 = this.dc_1 + 1 | 0;
    }
     while (inductionVariable < width);
  return value;
};
function get_EASY() {
  _init_properties_Cast_kt__ws3p29();
  return EASY;
}
var EASY;
function get_SLEEPY() {
  _init_properties_Cast_kt__ws3p29();
  return SLEEPY;
}
var SLEEPY;
function get_SLOW() {
  _init_properties_Cast_kt__ws3p29();
  return SLOW;
}
var SLOW;
function get_SNEEZER() {
  _init_properties_Cast_kt__ws3p29();
  return SNEEZER;
}
var SNEEZER;
function get_CHEWER() {
  _init_properties_Cast_kt__ws3p29();
  return CHEWER;
}
var CHEWER;
function get_PICKER() {
  _init_properties_Cast_kt__ws3p29();
  return PICKER;
}
var PICKER;
function get_YAWNER() {
  _init_properties_Cast_kt__ws3p29();
  return YAWNER;
}
var YAWNER;
function get_DREAMER() {
  _init_properties_Cast_kt__ws3p29();
  return DREAMER;
}
var DREAMER;
function get_TALKER() {
  _init_properties_Cast_kt__ws3p29();
  return TALKER;
}
var TALKER;
function get_TEASER() {
  _init_properties_Cast_kt__ws3p29();
  return TEASER;
}
var TEASER;
function get_HIDER() {
  _init_properties_Cast_kt__ws3p29();
  return HIDER;
}
var HIDER;
function get_RUNNER() {
  _init_properties_Cast_kt__ws3p29();
  return RUNNER;
}
var RUNNER;
function get_SHY() {
  _init_properties_Cast_kt__ws3p29();
  return SHY;
}
var SHY;
function get_LARGE() {
  _init_properties_Cast_kt__ws3p29();
  return LARGE;
}
var LARGE;
function get_SPY() {
  _init_properties_Cast_kt__ws3p29();
  return SPY;
}
var SPY;
function get_CLOWN() {
  _init_properties_Cast_kt__ws3p29();
  return CLOWN;
}
var CLOWN;
function get_SLEEPER() {
  _init_properties_Cast_kt__ws3p29();
  return SLEEPER;
}
var SLEEPER;
function get_GIGGLER() {
  _init_properties_Cast_kt__ws3p29();
  return GIGGLER;
}
var GIGGLER;
function get_DANCER() {
  _init_properties_Cast_kt__ws3p29();
  return DANCER;
}
var DANCER;
function get_LIFTER() {
  _init_properties_Cast_kt__ws3p29();
  return LIFTER;
}
var LIFTER;
function get_TROUBLE() {
  _init_properties_Cast_kt__ws3p29();
  return TROUBLE;
}
var TROUBLE;
function get_FIRST() {
  _init_properties_Cast_kt__ws3p29();
  return FIRST;
}
var FIRST;
function get_ANY() {
  _init_properties_Cast_kt__ws3p29();
  return ANY;
}
var ANY;
function get_PACK() {
  _init_properties_Cast_kt__ws3p29();
  return PACK;
}
var PACK;
function get_PLAIN() {
  _init_properties_Cast_kt__ws3p29();
  return PLAIN;
}
var PLAIN;
function get_SAME() {
  _init_properties_Cast_kt__ws3p29();
  return SAME;
}
var SAME;
function get_TWISTS() {
  _init_properties_Cast_kt__ws3p29();
  return TWISTS;
}
var TWISTS;
function get_PACE() {
  _init_properties_Cast_kt__ws3p29();
  return PACE;
}
var PACE;
function get_SPECIAL_PACE() {
  _init_properties_Cast_kt__ws3p29();
  return SPECIAL_PACE;
}
var SPECIAL_PACE;
function get_FLAT() {
  _init_properties_Cast_kt__ws3p29();
  return FLAT;
}
var FLAT;
function Slot(habit, hears, warms, holds, call, need) {
  call = call === VOID ? Call_CHEESE_getInstance() : call;
  need = need === VOID ? 1 : need;
  this.fc_1 = habit;
  this.gc_1 = hears;
  this.hc_1 = warms;
  this.ic_1 = holds;
  this.jc_1 = call;
  this.kc_1 = need;
}
var static_init_called;
function static_init() {
  if (static_init_called)
    return Unit_instance;
  static_init_called = true;
  Special_REUNION_instance = new Special('REUNION', 0);
  Special_NURSERY_instance = new Special('NURSERY', 1);
  Special_WALLFLOWERS_instance = new Special('WALLFLOWERS', 2);
  Special_PARK_instance = new Special('PARK', 3);
  Special_SPY_instance = new Special('SPY', 4);
  Special_PIES_instance = new Special('PIES', 5);
  Special_TROPHY_instance = new Special('TROPHY', 6);
  Special_FINALE_instance = new Special('FINALE', 7);
}
var Special_REUNION_instance;
var Special_NURSERY_instance;
var Special_WALLFLOWERS_instance;
var Special_PARK_instance;
var Special_SPY_instance;
var Special_PIES_instance;
var Special_TROPHY_instance;
var Special_FINALE_instance;
function values() {
  static_init();
  return [Special_REUNION_getInstance(), Special_NURSERY_getInstance(), Special_WALLFLOWERS_getInstance(), Special_PARK_getInstance(), Special_SPY_getInstance(), Special_PIES_getInstance(), Special_TROPHY_getInstance(), Special_FINALE_getInstance()];
}
function get_entries() {
  static_init();
  if ($ENTRIES == null)
    $ENTRIES = enumEntries(values());
  return $ENTRIES;
}
var $ENTRIES;
function Special(name, ordinal) {
  Enum.call(this, name, ordinal);
}
var static_init_called_0;
function static_init_0() {
  if (static_init_called_0)
    return Unit_instance;
  static_init_called_0 = true;
  Kind_JUMP_instance = new Kind('JUMP', 0);
  Kind_HIDE_instance = new Kind('HIDE', 1);
  Kind_SILLY_instance = new Kind('SILLY', 2);
  Kind_NAP_instance = new Kind('NAP', 3);
  Kind_SERIOUS_instance = new Kind('SERIOUS', 4);
  Kind_FREEZE_instance = new Kind('FREEZE', 5);
}
var Kind_JUMP_instance;
var Kind_HIDE_instance;
var Kind_SILLY_instance;
var Kind_NAP_instance;
var Kind_SERIOUS_instance;
var Kind_FREEZE_instance;
function values_0() {
  static_init_0();
  return [Kind_JUMP_getInstance(), Kind_HIDE_getInstance(), Kind_SILLY_getInstance(), Kind_NAP_getInstance(), Kind_SERIOUS_getInstance(), Kind_FREEZE_getInstance()];
}
function get_entries_0() {
  static_init_0();
  if ($ENTRIES_0 == null)
    $ENTRIES_0 = enumEntries(values_0());
  return $ENTRIES_0;
}
var $ENTRIES_0;
function Kind(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function get_shy(_this__u8e3s4) {
  _init_properties_Cast_kt__ws3p29();
  return equals(_this__u8e3s4.qc_1, Special_WALLFLOWERS_getInstance());
}
function cast(seed, n, visitors, team) {
  visitors = visitors === VOID ? emptyList() : visitors;
  team = team === VOID ? null : team;
  _init_properties_Cast_kt__ws3p29();
  var rng = new Rng(imul_0(seed, 131) + n | 0);
  var special_0 = special(seed, n);
  var calm = contains(setOf_0([Special_PARK_getInstance(), Special_PIES_getInstance(), Special_SPY_getInstance()]), special_0);
  var tmp = slots(seed, n, special_0);
  // Inline function 'kotlin.takeIf' call
  var tmp_0;
  if (equals(special_0, Special_REUNION_getInstance())) {
    tmp_0 = visitors;
  } else {
    tmp_0 = null;
  }
  var tmp$ret$0 = tmp_0;
  var people = fill_0(tmp, rng, tmp$ret$0, nerves(n), n > 0, n < 9, team);
  // Inline function 'kotlin.takeIf' call
  var this_0 = get_indices_1(people);
  var tmp_1;
  if (get_SAME().r(people.k(0).ad_1.wc_1)) {
    tmp_1 = this_0;
  } else {
    tmp_1 = null;
  }
  var tmp0_safe_receiver = tmp_1;
  var tmp_2;
  if (tmp0_safe_receiver == null) {
    tmp_2 = null;
  } else {
    // Inline function 'kotlin.let' call
    var tmp_3 = toList(tmp0_safe_receiver);
    var tmp0 = generateSequence_0(tmp_3, cast$lambda(rng));
    var tmp$ret$6;
    $l$block: {
      // Inline function 'kotlin.sequences.first' call
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (element.l() <= ((count(tmp0_safe_receiver) + 1 | 0) / 2 | 0)) {
          tmp$ret$6 = element;
          break $l$block;
        }
      }
      throw NoSuchElementException_init_$Create$_0('Sequence contains no element matching the predicate.');
    }
    tmp_2 = tmp$ret$6;
  }
  var split = tmp_2;
  var tmp_4;
  if (split == null) {
    // Inline function 'kotlin.collections.filter' call
    var tmp0_0 = get_indices_1(people);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var inductionVariable = tmp0_0.ra_1;
    var last_0 = tmp0_0.sa_1;
    if (inductionVariable <= last_0)
      do {
        var element_0 = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element_0;
        if (!people.k(it).dd_1) {
          destination.f(element_0);
        }
      }
       while (!(element_0 === last_0));
    // Inline function 'kotlin.collections.ifEmpty' call
    var tmp_5;
    if (destination.j()) {
      tmp_5 = listOf(0);
    } else {
      tmp_5 = destination;
    }
    // Inline function 'kotlin.let' call
    var it_0 = tmp_5;
    tmp_4 = it_0.l() < 2 ? plus(it_0, take(minus_0(get_indices_1(people), toSet_0(it_0)), 1)) : it_0;
  } else {
    tmp_4 = split;
  }
  var busy = tmp_4;
  // Inline function 'kotlin.collections.mapIndexed' call
  // Inline function 'kotlin.collections.mapIndexedTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(people, 10));
  var index = 0;
  var _iterator__ex2g4s_0 = people.g();
  while (_iterator__ex2g4s_0.h()) {
    var item = _iterator__ex2g4s_0.i();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var i = checkIndexOverflow(_unary__edvuaz);
    var tmp_6;
    if (calm) {
      var tmp0_ready = !equals(item.ad_1.rc_1, Habit_SPY_getInstance());
      var tmp1_who = item.ad_1.ed(VOID, VOID, VOID, 99.0);
      tmp_6 = item.fd(VOID, VOID, tmp1_who, VOID, VOID, tmp0_ready);
    } else if (busy.r(i)) {
      tmp_6 = item.fd(VOID, VOID, VOID, VOID, VOID, false);
    } else {
      var tmp2_who = item.ad_1.ed(VOID, VOID, VOID, 99.0);
      tmp_6 = item.fd(VOID, VOID, tmp2_who, VOID, VOID, true);
    }
    var tmp$ret$17 = tmp_6;
    destination_0.f(tmp$ret$17);
  }
  var guests = destination_0;
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s_1 = guests.g();
  while (_iterator__ex2g4s_1.h()) {
    var element_1 = _iterator__ex2g4s_1.i();
    var tmp_7 = sum;
    sum = tmp_7 + (element_1.dd_1 ? 0 : element_1.cd_1) | 0;
  }
  var pokes = sum;
  var work;
  switch (special_0 == null ? -1 : special_0.v1_1) {
    case 3:
      work = guests.l();
      break;
    case 5:
      work = imul_0(guests.l(), 2);
      break;
    case 4:
      work = 3;
      break;
    default:
      work = pokes;
      break;
  }
  var tmp_8;
  if (special_0 == null) {
    var tmp_9 = get_PACE();
    // Inline function 'kotlin.let' call
    var it_1 = last(people);
    var tmp_10;
    var tmp$ret$22;
    $l$block_1: {
      // Inline function 'kotlin.collections.any' call
      var tmp_11;
      if (isInterface(people, Collection)) {
        tmp_11 = people.j();
      } else {
        tmp_11 = false;
      }
      if (tmp_11) {
        tmp$ret$22 = false;
        break $l$block_1;
      }
      var _iterator__ex2g4s_2 = people.g();
      while (_iterator__ex2g4s_2.h()) {
        var element_2 = _iterator__ex2g4s_2.i();
        if (!(element_2.bd_1 == null)) {
          tmp$ret$22 = true;
          break $l$block_1;
        }
      }
      tmp$ret$22 = false;
    }
    if (tmp$ret$22) {
      tmp_10 = null;
    } else {
      tmp_10 = it_1.ad_1.wc_1;
    }
    var tmp$ret$20 = tmp_10;
    var tmp3_elvis_lhs = tmp_9.s1(tmp$ret$20);
    tmp_8 = tmp3_elvis_lhs == null ? 1.0 : tmp3_elvis_lhs;
  } else {
    tmp_8 = getValue(get_SPECIAL_PACE(), special_0);
  }
  var pace = tmp_8;
  var tmp0_1 = special_0 == null ? -1 : special_0.v1_1;
  var hands = 78.0 + (tmp0_1 === 2 ? pokes * 36.0 : tmp0_1 === 5 ? imul_0(guests.l(), 4) * 16.8 * 0.72 : work * 16.8);
  var tmp_12 = time(n, guests.l(), work);
  var tmp_13;
  if (n < 4) {
    // Inline function 'kotlin.comparisons.maxOf' call
    tmp_13 = Math.max(1.0, pace);
  } else {
    tmp_13 = pace;
  }
  // Inline function 'kotlin.comparisons.maxOf' call
  var c = tmp_12 * tmp_13;
  var tmp$ret$25 = Math.max(120.0, hands, c);
  var time_0 = numberToInt(tmp$ret$25);
  return new Group(guests, time_0, (new Rng(seed)).hd(16777216), twist(seed, n, special_0), rng.hd(1000), special_0);
}
function get_hall(_this__u8e3s4) {
  _init_properties_Cast_kt__ws3p29();
  return equals(_this__u8e3s4.qc_1, Special_TROPHY_getInstance()) || equals(_this__u8e3s4.qc_1, Special_FINALE_getInstance());
}
function get_messy(_this__u8e3s4) {
  _init_properties_Cast_kt__ws3p29();
  return equals(_this__u8e3s4.qc_1, Special_PIES_getInstance());
}
function get_giant(_this__u8e3s4) {
  _init_properties_Cast_kt__ws3p29();
  return equals(_this__u8e3s4.qc_1, Special_NURSERY_getInstance());
}
function get_flock(_this__u8e3s4) {
  _init_properties_Cast_kt__ws3p29();
  return equals(_this__u8e3s4.qc_1, Special_PARK_getInstance());
}
function special(seed, n) {
  _init_properties_Cast_kt__ws3p29();
  if (n === 23)
    return Special_FINALE_getInstance();
  if (n < 4 || (n % 3 | 0) === 0)
    return null;
  var rng = new Rng(imul_0(seed, 13) + 1 | 0);
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = pack(get_PACK(), imul_0(seed, 7) + 3 | 0, 0);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (!element.equals(Special_REUNION_getInstance()) && !element.equals(Special_TROPHY_getInstance())) {
      destination.f(element);
    }
  }
  var first = toMutableList(destination);
  first.o3(rng.hd(2), Special_REUNION_getInstance());
  first.o3(2 + rng.hd(2) | 0, Special_TROPHY_getInstance());
  return deal(first, imul_0(seed, 7) + 3 | 0, before(n));
}
function fill_0(slots, rng, visitors, nerves, some, plain, team) {
  _init_properties_Cast_kt__ws3p29();
  var tmp;
  if (visitors == null) {
    // Inline function 'kotlin.let' call
    var it = rng.id(get_entries_3());
    tmp = team == null ? it : team;
  } else {
    tmp = null;
  }
  var shirt = tmp;
  // Inline function 'kotlin.collections.mutableListOf' call
  var guests = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = get_TROUBLE();
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (!slots.r(element) && (nerves < 2.6 || (element.kc_1 === 1 && element.gc_1 < 0.5))) {
      destination.f(element);
    }
  }
  var trouble = toMutableList(destination);
  var trick = rng.hd(5);
  // Inline function 'kotlin.collections.orEmpty' call
  var tmp$ret$6 = visitors == null ? emptyList() : visitors;
  var waiting = toMutableList(tmp$ret$6);
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s_0 = slots.g();
  while (_iterator__ex2g4s_0.h()) {
    var item = _iterator__ex2g4s_0.i();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var i = checkIndexOverflow(_unary__edvuaz);
    var tmp_0;
    if (item === get_ANY()) {
      // Inline function 'kotlin.also' call
      var this_0 = rng.id(trouble);
      // Inline function 'kotlin.collections.minusAssign' call
      trouble.s2(this_0);
      tmp_0 = this_0;
    } else {
      tmp_0 = item;
    }
    var slot = tmp_0;
    var size = slot === get_HIDER() || get_LARGE().r(slot) ? Size_SMALL_getInstance() : i > 0 && slots.k(i - 1 | 0) === get_HIDER() ? Size_TALL_getInstance() : null;
    var wears = slot === get_SPY() && plain ? rng.id(minus(get_entries_3(), ensureNotNull(shirt))) : shirt;
    var tmp$ret$12;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s_1 = waiting.g();
      while (_iterator__ex2g4s_1.h()) {
        var element_0 = _iterator__ex2g4s_1.i();
        if (fill$fits(size, look(element_0)) && (!(slot === get_HIDER()) || !(element_0 === first(ensureNotNull(visitors))))) {
          tmp$ret$12 = element_0;
          break $l$block;
        }
      }
      tmp$ret$12 = null;
    }
    var tmp0_safe_receiver = tmp$ret$12;
    var tmp_1;
    if (tmp0_safe_receiver == null) {
      tmp_1 = null;
    } else {
      // Inline function 'kotlin.also' call
      // Inline function 'kotlin.collections.minusAssign' call
      waiting.s2(tmp0_safe_receiver);
      tmp_1 = tmp0_safe_receiver;
    }
    var visitor = tmp_1;
    var look_0;
    var seed;
    if (!(visitor == null)) {
      seed = visitor;
      look_0 = look(visitor);
    } else {
      $l$1: do {
        $l$0: do
          seed = rng.hd(16777216);
        while (false);
        // Inline function 'kotlin.let' call
        var l = look(seed, size, wears);
        var tmp_2;
        if (!fill$fits(size, l)) {
          tmp_2 = true;
        } else {
          var tmp$ret$19;
          $l$block_1: {
            // Inline function 'kotlin.collections.any' call
            var tmp_3;
            if (isInterface(guests, Collection)) {
              tmp_3 = guests.j();
            } else {
              tmp_3 = false;
            }
            if (tmp_3) {
              tmp$ret$19 = false;
              break $l$block_1;
            }
            var _iterator__ex2g4s_2 = guests.g();
            while (_iterator__ex2g4s_2.h()) {
              var element_1 = _iterator__ex2g4s_2.i();
              if (element_1.zc_1.kd_1.equals(l.kd_1) || element_1.zc_1.rd_1.equals(l.rd_1)) {
                tmp$ret$19 = true;
                break $l$block_1;
              }
            }
            tmp$ret$19 = false;
          }
          tmp_2 = tmp$ret$19;
        }
        var tmp$ret$17 = tmp_2;
      }
       while (tmp$ret$17);
      look_0 = look(seed, size, wears);
      if (slot === get_SPY()) {
        // Inline function 'kotlin.let' call
        var it_0 = (new Rng(seed)).id(plain ? get_entries_6() : minus(get_entries_6(), Disguise_BAG_getInstance()));
        var tmp0_$this = look_0;
        var tmp1_top = it_0.equals(Disguise_BAG_getInstance()) ? Top_NONE_getInstance() : look_0.rd_1;
        look_0 = tmp0_$this.yd(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp1_top, VOID, VOID, VOID, VOID, false, it_0);
      }
    }
    if (slot === get_GIGGLER())
      look_0 = look_0.yd(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, Top_HEADSET_getInstance());
    // Inline function 'kotlin.collections.plusAssign' call
    var element_2 = new Guest(seed, look_0, new Manner(slot.fc_1, slot.gc_1, slot.hc_1, slot.jc_1.equals(Call_JUMP_getInstance()) ? slot.ic_1 : slot.ic_1 * nerves * rng.zd(0.88, 1.12), rng.ae(), slot.jc_1, trick + i | 0), slot === get_HIDER() ? i + 1 | 0 : null, slot.kc_1, some && !(slot === get_HIDER()) && !equals(slot.fc_1, Habit_RUN_getInstance()) && !(slot === get_SPY()) && slot.kc_1 === 1 && !slot.jc_1.equals(Call_JUMP_getInstance()) && rng.ae() < 0.42);
    guests.f(element_2);
  }
  return guests;
}
function slots(seed, n, special) {
  _init_properties_Cast_kt__ws3p29();
  if (n === 0)
    return listOf_0([get_EASY(), (new Rng(imul_0(seed, 11) + 5 | 0)).id(get_FIRST())]);
  if (n === 2)
    return listOf_0([get_ANY(), get_EASY(), get_ANY()]);
  var late = coerceAtLeast(n - 5 | 0, 0);
  var tmp;
  switch (special == null ? -1 : special.v1_1) {
    case 1:
      tmp = listOf(deal(pack(get_LARGE(), imul_0(seed, 3) + 2 | 0, 0), imul_0(seed, 3) + 2 | 0, before(n) / get_PACK().l() | 0));
      break;
    case 2:
      // Inline function 'kotlin.comparisons.minOf' call

      var a = 3 + (n / 7 | 0) | 0;
      // Inline function 'kotlin.collections.List' call

      // Inline function 'kotlin.collections.MutableList' call

      var size = Math.min(a, 4);
      var list = ArrayList_init_$Create$_0(size);
      // Inline function 'kotlin.repeat' call

      var inductionVariable = 0;
      if (inductionVariable < size)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp$ret$5 = get_SHY();
          list.f(tmp$ret$5);
        }
         while (inductionVariable < size);
      tmp = list;
      break;
    case 3:
      // Inline function 'kotlin.collections.List' call

      // Inline function 'kotlin.collections.MutableList' call

      var list_0 = ArrayList_init_$Create$_0(5);
      // Inline function 'kotlin.repeat' call

      var inductionVariable_0 = 0;
      if (inductionVariable_0 < 5)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var tmp$ret$10 = get_EASY();
          list_0.f(tmp$ret$10);
        }
         while (inductionVariable_0 < 5);
      tmp = list_0;
      break;
    case 5:
      // Inline function 'kotlin.comparisons.minOf' call

      var a_0 = 3 + (n / 8 | 0) | 0;
      // Inline function 'kotlin.collections.List' call

      // Inline function 'kotlin.collections.MutableList' call

      var size_0 = Math.min(a_0, 4);
      var list_1 = ArrayList_init_$Create$_0(size_0);
      // Inline function 'kotlin.repeat' call

      var inductionVariable_1 = 0;
      if (inductionVariable_1 < size_0)
        do {
          var index_1 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var tmp$ret$16 = get_EASY();
          list_1.f(tmp$ret$16);
        }
         while (inductionVariable_1 < size_0);
      tmp = list_1;
      break;
    case 4:
      // Inline function 'kotlin.comparisons.minOf' call

      var a_1 = 5 + (late / 5 | 0) | 0;
      // Inline function 'kotlin.collections.List' call

      // Inline function 'kotlin.collections.MutableList' call

      var size_1 = Math.min(a_1, 7);
      var list_2 = ArrayList_init_$Create$_0(size_1);
      // Inline function 'kotlin.repeat' call

      var inductionVariable_2 = 0;
      if (inductionVariable_2 < size_1)
        do {
          var index_2 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          var tmp$ret$22 = get_EASY();
          list_2.f(tmp$ret$22);
        }
         while (inductionVariable_2 < size_1);
      // Inline function 'kotlin.also' call

      var this_0 = toMutableList(list_2);
      this_0.u((new Rng(imul_0(seed, 17) + n | 0)).hd(this_0.l()), get_SPY());
      tmp = this_0;
      break;
    case 6:
      // Inline function 'kotlin.comparisons.minOf' call

      var a_2 = 4 + (late / 5 | 0) | 0;
      // Inline function 'kotlin.collections.List' call

      // Inline function 'kotlin.collections.MutableList' call

      var size_2 = Math.min(a_2, 6);
      var list_3 = ArrayList_init_$Create$_0(size_2);
      // Inline function 'kotlin.repeat' call

      var inductionVariable_3 = 0;
      if (inductionVariable_3 < size_2)
        do {
          var index_3 = inductionVariable_3;
          inductionVariable_3 = inductionVariable_3 + 1 | 0;
          var tmp$ret$30 = get_LIFTER();
          list_3.f(tmp$ret$30);
        }
         while (inductionVariable_3 < size_2);
      tmp = list_3;
      break;
    case 7:
      var tmp_0 = listOf(get_EASY());
      // Inline function 'kotlin.collections.List' call

      // Inline function 'kotlin.collections.MutableList' call

      var list_4 = ArrayList_init_$Create$_0(6);
      // Inline function 'kotlin.repeat' call

      var inductionVariable_4 = 0;
      if (inductionVariable_4 < 6)
        do {
          var index_4 = inductionVariable_4;
          inductionVariable_4 = inductionVariable_4 + 1 | 0;
          var tmp$ret$35 = get_ANY();
          list_4.f(tmp$ret$35);
        }
         while (inductionVariable_4 < 6);
      tmp = plus(tmp_0, list_4);
      break;
    case 0:
      tmp = listOf_0([get_HIDER(), get_EASY(), get_ANY(), get_ANY(), get_ANY(), get_ANY()]);
      break;
    case -1:
      var tmp_1;
      switch (kind(seed, n).v1_1) {
        case 0:
          // Inline function 'kotlin.comparisons.minOf' call

          var a_3 = 3 + (late / 5 | 0) | 0;
          var tmp$ret$36 = Math.min(a_3, 5);
          tmp_1 = jumpers(tmp$ret$36);
          break;
        case 2:
          tmp_1 = slots$some(n, late, get_CLOWN());
          break;
        case 3:
          tmp_1 = slots$some(n, late, get_SLEEPER());
          break;
        case 4:
          tmp_1 = slots$some(n, late, get_GIGGLER());
          break;
        case 5:
          tmp_1 = slots$some(n, late, get_DANCER());
          break;
        case 1:
          var tmp_2 = listOf_0([get_HIDER(), get_EASY(), get_ANY(), get_SLEEPY()]);
          // Inline function 'kotlin.comparisons.minOf' call

          var a_4 = late / 4 | 0;
          // Inline function 'kotlin.collections.List' call

          // Inline function 'kotlin.collections.MutableList' call

          var size_3 = Math.min(a_4, 3);
          var list_5 = ArrayList_init_$Create$_0(size_3);
          // Inline function 'kotlin.repeat' call

          var inductionVariable_5 = 0;
          if (inductionVariable_5 < size_3)
            do {
              var index_5 = inductionVariable_5;
              inductionVariable_5 = inductionVariable_5 + 1 | 0;
              var tmp$ret$42 = get_ANY();
              list_5.f(tmp$ret$42);
            }
             while (inductionVariable_5 < size_3);
          tmp_1 = plus(tmp_2, list_5);
          break;
        default:
          noWhenBranchMatchedException();
          break;
      }

      tmp = tmp_1;
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
}
function nerves(n) {
  _init_properties_Cast_kt__ws3p29();
  // Inline function 'kotlin.comparisons.maxOf' call
  var b = 2.9 - 0.13 * n;
  return Math.max(1.0, b);
}
function time(n, people, pokes) {
  _init_properties_Cast_kt__ws3p29();
  var tmp = 2.0 + 0.22 * people + 0.62 * pokes;
  // Inline function 'kotlin.comparisons.maxOf' call
  var b = 1.5 - 0.08 * n;
  return tmp * Math.max(0.36, b) * 60;
}
function twist(seed, n, special) {
  _init_properties_Cast_kt__ws3p29();
  if (equals(special, Special_REUNION_getInstance()))
    return (new Rng(seed + imul_0(n, 53) | 0)).ae() < 0.5 ? Twist_GHOST_getInstance() : null;
  if (n < 3 || !(special == null))
    return null;
  var one = ordinary(n) - 1 | 0;
  var first = pack(get_TWISTS(), imul_0(seed, 5) + 1 | 0, 0);
  // Inline function 'kotlin.let' call
  var it = imul_0(one / get_TWISTS().l() | 0, get_TWISTS().l());
  var near = until(it, it + get_TWISTS().l() | 0);
  var tmp$ret$2;
  $l$block: {
    // Inline function 'kotlin.collections.first' call
    var inductionVariable = near.ra_1;
    var last = near.sa_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it_0 = element;
        if (twist$plan(first, seed, it_0).equals(Twist_DARK_getInstance())) {
          tmp$ret$2 = element;
          break $l$block;
        }
      }
       while (!(element === last));
    throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
  }
  var dark = tmp$ret$2;
  var tmp;
  if (twist$hides(seed, dark)) {
    var tmp$ret$4;
    $l$block_0: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var inductionVariable_0 = near.ra_1;
      var last_0 = near.sa_1;
      if (inductionVariable_0 <= last_0)
        do {
          var element_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var it_1 = element_0;
          if (!twist$hides(seed, it_1)) {
            tmp$ret$4 = element_0;
            break $l$block_0;
          }
        }
         while (!(element_0 === last_0));
      tmp$ret$4 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$4;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      var tmp$ret$6;
      $l$block_1: {
        // Inline function 'kotlin.collections.first' call
        var inductionVariable_1 = near.ra_1;
        var last_1 = near.sa_1;
        if (inductionVariable_1 <= last_1)
          do {
            var element_1 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var it_2 = element_1;
            if (!kind(seed, imul_0(3, it_2) + 3 | 0).equals(Kind_HIDE_getInstance())) {
              tmp$ret$6 = element_1;
              break $l$block_1;
            }
          }
           while (!(element_1 === last_1));
        throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
      }
      tmp_0 = tmp$ret$6;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    tmp = tmp_0;
  } else {
    tmp = dark;
  }
  var other = tmp;
  return twist$plan(first, seed, one === dark ? other : one === other ? dark : one);
}
function pack(cards, seed, round) {
  _init_properties_Cast_kt__ws3p29();
  var rest = toMutableList(cards);
  var shuffle = new Rng(seed ^ (imul_0(round, 7919) + 77 | 0));
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var size = cards.l();
  var list = ArrayList_init_$Create$_0(size);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < size)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.also' call
      var this_0 = shuffle.id(rest);
      // Inline function 'kotlin.collections.minusAssign' call
      rest.s2(this_0);
      list.f(this_0);
    }
     while (inductionVariable < size);
  return list;
}
function deal(first, seed, n) {
  _init_properties_Cast_kt__ws3p29();
  var order = first;
  var inductionVariable = 1;
  var last_0 = n / first.l() | 0;
  if (inductionVariable <= last_0)
    do {
      var round = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var next = pack(first, seed, round);
      order = equals(next.k(0), last(order)) ? plus(listOf_0([next.k(1), next.k(0)]), drop(next, 2)) : next;
    }
     while (!(round === last_0));
  return order.k(n % first.l() | 0);
}
function before(n) {
  _init_properties_Cast_kt__ws3p29();
  return imul_0((n - 4 | 0) / 3 | 0, 2) + ((n - 4 | 0) % 3 | 0) | 0;
}
function kind(seed, n) {
  _init_properties_Cast_kt__ws3p29();
  var order = pack(get_entries_0(), seed, 0);
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.first' call
    var _iterator__ex2g4s = order.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (get_PLAIN().r(element)) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
  }
  var first = tmp$ret$0;
  return deal(plus(listOf(first), minus(order, first)), seed, ordinary(n));
}
function jumpers(n) {
  _init_properties_Cast_kt__ws3p29();
  // Inline function 'kotlin.let' call
  var one = new Slot(null, 0.02, 0.0, 0.6 + 0.35 * n, Call_JUMP_getInstance());
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$_0(n);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < n)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      list.f(one);
    }
     while (inductionVariable < n);
  return list;
}
function ordinary(n) {
  _init_properties_Cast_kt__ws3p29();
  return n / 3 | 0;
}
function cast$lambda($rng) {
  return function (rest) {
    // Inline function 'kotlin.collections.ifEmpty' call
    var this_0 = minus(rest, $rng.id(rest));
    var tmp;
    if (this_0.j()) {
      tmp = null;
    } else {
      tmp = this_0;
    }
    return tmp;
  };
}
function fill$fits(size_0, look) {
  return size_0 == null || (size(look.jd_1).equals(size_0) && (equals(size_0, Size_SMALL_getInstance()) || get_FLAT().r(look.rd_1)));
}
function slots$some($n, late, slot) {
  var tmp;
  if ($n === 1) {
    tmp = 3;
  } else {
    // Inline function 'kotlin.comparisons.minOf' call
    var a = 4 + (late / 4 | 0) | 0;
    tmp = Math.min(a, 6);
  }
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var size = tmp;
  var list = ArrayList_init_$Create$_0(size);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < size)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      list.f(slot);
    }
     while (inductionVariable < size);
  return list;
}
function twist$plan(first, $seed, k) {
  return deal(first, imul_0($seed, 5) + 1 | 0, k);
}
function twist$hides($seed, k) {
  // Inline function 'kotlin.let' call
  var it = kind($seed, imul_0(3, k) + 3 | 0);
  return it.equals(Kind_HIDE_getInstance()) || it.equals(Kind_FREEZE_getInstance());
}
function Special_REUNION_getInstance() {
  static_init();
  return Special_REUNION_instance;
}
function Special_NURSERY_getInstance() {
  static_init();
  return Special_NURSERY_instance;
}
function Special_WALLFLOWERS_getInstance() {
  static_init();
  return Special_WALLFLOWERS_instance;
}
function Special_PARK_getInstance() {
  static_init();
  return Special_PARK_instance;
}
function Special_SPY_getInstance() {
  static_init();
  return Special_SPY_instance;
}
function Special_PIES_getInstance() {
  static_init();
  return Special_PIES_instance;
}
function Special_TROPHY_getInstance() {
  static_init();
  return Special_TROPHY_instance;
}
function Special_FINALE_getInstance() {
  static_init();
  return Special_FINALE_instance;
}
function Kind_JUMP_getInstance() {
  static_init_0();
  return Kind_JUMP_instance;
}
function Kind_HIDE_getInstance() {
  static_init_0();
  return Kind_HIDE_instance;
}
function Kind_SILLY_getInstance() {
  static_init_0();
  return Kind_SILLY_instance;
}
function Kind_NAP_getInstance() {
  static_init_0();
  return Kind_NAP_instance;
}
function Kind_SERIOUS_getInstance() {
  static_init_0();
  return Kind_SERIOUS_instance;
}
function Kind_FREEZE_getInstance() {
  static_init_0();
  return Kind_FREEZE_instance;
}
var properties_initialized_Cast_kt_c6e5r3;
function _init_properties_Cast_kt__ws3p29() {
  if (!properties_initialized_Cast_kt_c6e5r3) {
    properties_initialized_Cast_kt_c6e5r3 = true;
    EASY = new Slot(null, 0.04, 0.13, 3.6);
    SLEEPY = new Slot(Habit_BLINK_getInstance(), 0.04, 0.13, 2.6, VOID, 2);
    SLOW = new Slot(Habit_SLOW_getInstance(), 0.55, 0.3, 3.2);
    SNEEZER = new Slot(Habit_SNEEZE_getInstance(), 0.04, 0.13, 2.2);
    CHEWER = new Slot(Habit_GUM_getInstance(), 0.04, 0.13, 2.9);
    PICKER = new Slot(Habit_NOSE_getInstance(), 0.04, 0.16, 2.5);
    YAWNER = new Slot(Habit_YAWN_getInstance(), 0.04, 0.16, 1.7);
    DREAMER = new Slot(Habit_DREAM_getInstance(), 0.12, 0.16, 2.6);
    TALKER = new Slot(Habit_TALK_getInstance(), 0.04, 0.13, 1.6);
    TEASER = new Slot(Habit_TONGUE_getInstance(), 0.04, 0.13, 2.4);
    HIDER = new Slot(Habit_HOP_getInstance(), 0.04, 0.16, 2.2);
    RUNNER = new Slot(Habit_RUN_getInstance(), 0.05, 0.42, 2.2);
    SHY = new Slot(Habit_RUN_getInstance(), 0.0, 0.1, 5.0);
    // Inline function 'kotlin.collections.map' call
    var this_0 = listOf_0([Habit_CRY_getInstance(), Habit_BLINK_getInstance(), Habit_GUM_getInstance()]);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$2 = new Slot(item, 0.0, 0.15, 5.0, VOID, 5);
      destination.f(tmp$ret$2);
    }
    LARGE = destination;
    SPY = new Slot(Habit_SPY_getInstance(), 0.0, 0.1, 99.0);
    CLOWN = new Slot(null, 0.03, 0.12, 2.3, Call_SILLY_getInstance());
    SLEEPER = new Slot(null, 0.03, 0.12, 2.1, Call_NAP_getInstance());
    GIGGLER = new Slot(null, 0.03, 0.12, 2.2, Call_SERIOUS_getInstance());
    DANCER = new Slot(null, 0.02, 0.08, 2.3, Call_FREEZE_getInstance());
    LIFTER = new Slot(null, 0.03, 0.14, 2.6, Call_LIFT_getInstance());
    TROUBLE = listOf_0([get_SLEEPY(), get_SLOW(), get_SNEEZER(), get_CHEWER(), get_PICKER(), get_YAWNER(), get_DREAMER(), get_TALKER(), get_TEASER(), get_RUNNER()]);
    FIRST = listOf_0([get_SNEEZER(), get_PICKER(), get_TEASER(), get_CHEWER()]);
    ANY = new Slot(null, 0.0, 0.0, 0.0);
    PACK = minus(get_entries(), Special_FINALE_getInstance());
    PLAIN = setOf_0([Kind_NAP_getInstance(), Kind_SILLY_getInstance(), Kind_SERIOUS_getInstance()]);
    SAME = setOf_0([Call_SILLY_getInstance(), Call_NAP_getInstance(), Call_SERIOUS_getInstance(), Call_FREEZE_getInstance(), Call_LIFT_getInstance()]);
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = get_entries_9();
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = tmp0.g();
    while (_iterator__ex2g4s_0.h()) {
      var element = _iterator__ex2g4s_0.i();
      if (!element.equals(Twist_GHOST_getInstance())) {
        destination_0.f(element);
      }
    }
    TWISTS = destination_0;
    PACE = mapOf_0([to(null, 1.4), to(Call_JUMP_getInstance(), 1.35), to(Call_NAP_getInstance(), 1.2), to(Call_FREEZE_getInstance(), 1.1), to(Call_SERIOUS_getInstance(), 1.1), to(Call_SILLY_getInstance(), 1.05)]);
    SPECIAL_PACE = mapOf_0([to(Special_REUNION_getInstance(), 1.05), to(Special_NURSERY_getInstance(), 0.6), to(Special_WALLFLOWERS_getInstance(), 1.15), to(Special_PARK_getInstance(), 0.65), to(Special_SPY_getInstance(), 0.8), to(Special_PIES_getInstance(), 1.45), to(Special_TROPHY_getInstance(), 0.6), to(Special_FINALE_getInstance(), 1.15)]);
    FLAT = setOf_0([Top_NONE_getInstance(), Top_HEADSET_getInstance(), Top_TUFT_getInstance(), Top_EARS_getInstance()]);
  }
}
function Face(dials) {
  var tmp;
  if (dials === VOID) {
    var tmp_0 = 0;
    var tmp_1 = get_entries_1().l();
    var tmp_2 = new Float64Array(tmp_1);
    while (tmp_0 < tmp_1) {
      var tmp_3 = tmp_0;
      tmp_2[tmp_3] = get_entries_1().k(tmp_3).de_1;
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp = tmp_2;
  } else {
    tmp = dials;
  }
  dials = tmp;
  this.ee_1 = dials;
}
protoOf(Face).fe = function (dial) {
  return this.ee_1[dial.v1_1];
};
protoOf(Face).ge = function (dial, value) {
  this.ee_1[dial.v1_1] = value;
};
protoOf(Face).he = function (dial, to, part) {
  var _array__4zh2yp = this.ee_1;
  var _index_0__fvwizt = dial.v1_1;
  _array__4zh2yp[_index_0__fvwizt] = _array__4zh2yp[_index_0__fvwizt] + (to - this.ee_1[dial.v1_1]) * coerceIn(part, 0.0, 1.0);
};
function ease(t, from, to) {
  if (from === to)
    return t < from ? 0.0 : 1.0;
  var x = coerceIn((t - from) / (to - from), 0.0, 1.0);
  return x * x * (3 - 2 * x);
}
var static_init_called_1;
function static_init_1() {
  if (static_init_called_1)
    return Unit_instance;
  static_init_called_1 = true;
  Dial_YAW_instance = new Dial('YAW', 0, 0.0);
  Dial_PITCH_instance = new Dial('PITCH', 1, 0.0);
  Dial_ROLL_instance = new Dial('ROLL', 2, 0.0);
  Dial_LID_L_instance = new Dial('LID_L', 3, 0.0);
  Dial_LID_R_instance = new Dial('LID_R', 4, 0.0);
  Dial_SQUINT_instance = new Dial('SQUINT', 5, 0.0);
  Dial_LOOK_X_instance = new Dial('LOOK_X', 6, 0.0);
  Dial_LOOK_Y_instance = new Dial('LOOK_Y', 7, 0.0);
  Dial_CROSS_instance = new Dial('CROSS', 8, 0.0);
  Dial_POP_instance = new Dial('POP', 9, 0.0);
  Dial_BROW_instance = new Dial('BROW', 10, 0.0);
  Dial_WORRY_instance = new Dial('WORRY', 11, 0.0);
  Dial_OPEN_instance = new Dial('OPEN', 12, 0.0);
  Dial_WIDTH_instance = new Dial('WIDTH', 13, 0.45);
  Dial_SMILE_instance = new Dial('SMILE', 14, 0.15);
  Dial_SKEW_instance = new Dial('SKEW', 15, 0.0);
  Dial_TONGUE_instance = new Dial('TONGUE', 16, 0.0);
  Dial_TEETH_instance = new Dial('TEETH', 17, 0.0);
  Dial_WAVE_instance = new Dial('WAVE', 18, 0.0);
  Dial_PUFF_instance = new Dial('PUFF', 19, 0.0);
  Dial_STRETCH_instance = new Dial('STRETCH', 20, 0.0);
  Dial_LEAN_instance = new Dial('LEAN', 21, 0.0);
  Dial_HOP_instance = new Dial('HOP', 22, 0.0);
  Dial_ARM_L_instance = new Dial('ARM_L', 23, 0.0);
  Dial_ARM_R_instance = new Dial('ARM_R', 24, 0.0);
  Dial_BUBBLE_instance = new Dial('BUBBLE', 25, 0.0);
  Dial_TEARS_instance = new Dial('TEARS', 26, 0.0);
  Dial_MOVE_instance = new Dial('MOVE', 27, 0.0);
}
var Dial_YAW_instance;
var Dial_PITCH_instance;
var Dial_ROLL_instance;
var Dial_LID_L_instance;
var Dial_LID_R_instance;
var Dial_SQUINT_instance;
var Dial_LOOK_X_instance;
var Dial_LOOK_Y_instance;
var Dial_CROSS_instance;
var Dial_POP_instance;
var Dial_BROW_instance;
var Dial_WORRY_instance;
var Dial_OPEN_instance;
var Dial_WIDTH_instance;
var Dial_SMILE_instance;
var Dial_SKEW_instance;
var Dial_TONGUE_instance;
var Dial_TEETH_instance;
var Dial_WAVE_instance;
var Dial_PUFF_instance;
var Dial_STRETCH_instance;
var Dial_LEAN_instance;
var Dial_HOP_instance;
var Dial_ARM_L_instance;
var Dial_ARM_R_instance;
var Dial_BUBBLE_instance;
var Dial_TEARS_instance;
var Dial_MOVE_instance;
function values_1() {
  static_init_1();
  return [Dial_YAW_getInstance(), Dial_PITCH_getInstance(), Dial_ROLL_getInstance(), Dial_LID_L_getInstance(), Dial_LID_R_getInstance(), Dial_SQUINT_getInstance(), Dial_LOOK_X_getInstance(), Dial_LOOK_Y_getInstance(), Dial_CROSS_getInstance(), Dial_POP_getInstance(), Dial_BROW_getInstance(), Dial_WORRY_getInstance(), Dial_OPEN_getInstance(), Dial_WIDTH_getInstance(), Dial_SMILE_getInstance(), Dial_SKEW_getInstance(), Dial_TONGUE_getInstance(), Dial_TEETH_getInstance(), Dial_WAVE_getInstance(), Dial_PUFF_getInstance(), Dial_STRETCH_getInstance(), Dial_LEAN_getInstance(), Dial_HOP_getInstance(), Dial_ARM_L_getInstance(), Dial_ARM_R_getInstance(), Dial_BUBBLE_getInstance(), Dial_TEARS_getInstance(), Dial_MOVE_getInstance()];
}
function get_entries_1() {
  static_init_1();
  if ($ENTRIES_1 == null)
    $ENTRIES_1 = enumEntries(values_1());
  return $ENTRIES_1;
}
var $ENTRIES_1;
function Dial(name, ordinal, rest) {
  Enum.call(this, name, ordinal);
  this.de_1 = rest;
}
function bump(t, a, b, c, d) {
  return ease(t, a, b) * (1 - ease(t, c, d));
}
function Dial_YAW_getInstance() {
  static_init_1();
  return Dial_YAW_instance;
}
function Dial_PITCH_getInstance() {
  static_init_1();
  return Dial_PITCH_instance;
}
function Dial_ROLL_getInstance() {
  static_init_1();
  return Dial_ROLL_instance;
}
function Dial_LID_L_getInstance() {
  static_init_1();
  return Dial_LID_L_instance;
}
function Dial_LID_R_getInstance() {
  static_init_1();
  return Dial_LID_R_instance;
}
function Dial_SQUINT_getInstance() {
  static_init_1();
  return Dial_SQUINT_instance;
}
function Dial_LOOK_X_getInstance() {
  static_init_1();
  return Dial_LOOK_X_instance;
}
function Dial_LOOK_Y_getInstance() {
  static_init_1();
  return Dial_LOOK_Y_instance;
}
function Dial_CROSS_getInstance() {
  static_init_1();
  return Dial_CROSS_instance;
}
function Dial_POP_getInstance() {
  static_init_1();
  return Dial_POP_instance;
}
function Dial_BROW_getInstance() {
  static_init_1();
  return Dial_BROW_instance;
}
function Dial_WORRY_getInstance() {
  static_init_1();
  return Dial_WORRY_instance;
}
function Dial_OPEN_getInstance() {
  static_init_1();
  return Dial_OPEN_instance;
}
function Dial_WIDTH_getInstance() {
  static_init_1();
  return Dial_WIDTH_instance;
}
function Dial_SMILE_getInstance() {
  static_init_1();
  return Dial_SMILE_instance;
}
function Dial_SKEW_getInstance() {
  static_init_1();
  return Dial_SKEW_instance;
}
function Dial_TONGUE_getInstance() {
  static_init_1();
  return Dial_TONGUE_instance;
}
function Dial_TEETH_getInstance() {
  static_init_1();
  return Dial_TEETH_instance;
}
function Dial_WAVE_getInstance() {
  static_init_1();
  return Dial_WAVE_instance;
}
function Dial_PUFF_getInstance() {
  static_init_1();
  return Dial_PUFF_instance;
}
function Dial_STRETCH_getInstance() {
  static_init_1();
  return Dial_STRETCH_instance;
}
function Dial_LEAN_getInstance() {
  static_init_1();
  return Dial_LEAN_instance;
}
function Dial_HOP_getInstance() {
  static_init_1();
  return Dial_HOP_instance;
}
function Dial_ARM_L_getInstance() {
  static_init_1();
  return Dial_ARM_L_instance;
}
function Dial_ARM_R_getInstance() {
  static_init_1();
  return Dial_ARM_R_instance;
}
function Dial_BUBBLE_getInstance() {
  static_init_1();
  return Dial_BUBBLE_instance;
}
function Dial_TEARS_getInstance() {
  static_init_1();
  return Dial_TEARS_instance;
}
function Dial_MOVE_getInstance() {
  static_init_1();
  return Dial_MOVE_instance;
}
function get_NOISES() {
  _init_properties_Guest_kt__h3wbc6();
  return NOISES;
}
var NOISES;
function get_LAUGH() {
  _init_properties_Guest_kt__h3wbc6();
  return LAUGH;
}
var LAUGH;
var static_init_called_2;
function static_init_2() {
  if (static_init_called_2)
    return Unit_instance;
  static_init_called_2 = true;
  Habit_BLINK_instance = new Habit('BLINK', 0);
  Habit_SLOW_instance = new Habit('SLOW', 1);
  Habit_SNEEZE_instance = new Habit('SNEEZE', 2);
  Habit_HOP_instance = new Habit('HOP', 3);
  Habit_GUM_instance = new Habit('GUM', 4);
  Habit_YAWN_instance = new Habit('YAWN', 5);
  Habit_NOSE_instance = new Habit('NOSE', 6);
  Habit_DREAM_instance = new Habit('DREAM', 7);
  Habit_TALK_instance = new Habit('TALK', 8);
  Habit_TONGUE_instance = new Habit('TONGUE', 9);
  Habit_RUN_instance = new Habit('RUN', 10);
  Habit_CRY_instance = new Habit('CRY', 11);
  Habit_SPY_instance = new Habit('SPY', 12);
}
var Habit_BLINK_instance;
var Habit_SLOW_instance;
var Habit_SNEEZE_instance;
var Habit_HOP_instance;
var Habit_GUM_instance;
var Habit_YAWN_instance;
var Habit_NOSE_instance;
var Habit_DREAM_instance;
var Habit_TALK_instance;
var Habit_TONGUE_instance;
var Habit_RUN_instance;
var Habit_CRY_instance;
var Habit_SPY_instance;
function Habit(name, ordinal) {
  Enum.call(this, name, ordinal);
}
var static_init_called_3;
function static_init_3() {
  if (static_init_called_3)
    return Unit_instance;
  static_init_called_3 = true;
  Call_CHEESE_instance = new Call('CHEESE', 0);
  Call_JUMP_instance = new Call('JUMP', 1);
  Call_SILLY_instance = new Call('SILLY', 2);
  Call_NAP_instance = new Call('NAP', 3);
  Call_SERIOUS_instance = new Call('SERIOUS', 4);
  Call_FREEZE_instance = new Call('FREEZE', 5);
  Call_LIFT_instance = new Call('LIFT', 6);
}
var Call_CHEESE_instance;
var Call_JUMP_instance;
var Call_SILLY_instance;
var Call_NAP_instance;
var Call_SERIOUS_instance;
var Call_FREEZE_instance;
var Call_LIFT_instance;
function Call(name, ordinal) {
  Enum.call(this, name, ordinal);
}
var static_init_called_4;
function static_init_4() {
  if (static_init_called_4)
    return Unit_instance;
  static_init_called_4 = true;
  Noise_WAH_instance = new Noise('WAH', 0);
  Noise_AH_instance = new Noise('AH', 1);
  Noise_AAH_instance = new Noise('AAH', 2);
  Noise_CHOO_instance = new Noise('CHOO', 3);
  Noise_POP_instance = new Noise('POP', 4);
  Noise_BOING_instance = new Noise('BOING', 5);
  Noise_YAWN_instance = new Noise('YAWN', 6);
  Noise_BABBLE_instance = new Noise('BABBLE', 7);
  Noise_BLEH_instance = new Noise('BLEH', 8);
  Noise_SNORE_instance = new Noise('SNORE', 9);
  Noise_CHEESE_instance = new Noise('CHEESE', 10);
  Noise_HA_instance = new Noise('HA', 11);
  Noise_HM_instance = new Noise('HM', 12);
}
var Noise_WAH_instance;
var Noise_AH_instance;
var Noise_AAH_instance;
var Noise_CHOO_instance;
var Noise_POP_instance;
var Noise_BOING_instance;
var Noise_YAWN_instance;
var Noise_BABBLE_instance;
var Noise_BLEH_instance;
var Noise_SNORE_instance;
var Noise_CHEESE_instance;
var Noise_HA_instance;
var Noise_HM_instance;
function Noise(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Manner(habit, hears, warms, holds, beat, call, trick) {
  call = call === VOID ? Call_CHEESE_getInstance() : call;
  trick = trick === VOID ? 0 : trick;
  this.rc_1 = habit;
  this.sc_1 = hears;
  this.tc_1 = warms;
  this.uc_1 = holds;
  this.vc_1 = beat;
  this.wc_1 = call;
  this.xc_1 = trick;
}
protoOf(Manner).ie = function (habit, hears, warms, holds, beat, call, trick) {
  return new Manner(habit, hears, warms, holds, beat, call, trick);
};
protoOf(Manner).ed = function (habit, hears, warms, holds, beat, call, trick, $super) {
  habit = habit === VOID ? this.rc_1 : habit;
  hears = hears === VOID ? this.sc_1 : hears;
  warms = warms === VOID ? this.tc_1 : warms;
  holds = holds === VOID ? this.uc_1 : holds;
  beat = beat === VOID ? this.vc_1 : beat;
  call = call === VOID ? this.wc_1 : call;
  trick = trick === VOID ? this.xc_1 : trick;
  return $super === VOID ? this.ie(habit, hears, warms, holds, beat, call, trick) : $super.ie.call(this, habit, hears, warms, holds, beat, call, trick);
};
protoOf(Manner).toString = function () {
  return 'Manner(habit=' + toString_0(this.rc_1) + ', hears=' + this.sc_1 + ', warms=' + this.tc_1 + ', holds=' + this.uc_1 + ', beat=' + this.vc_1 + ', call=' + this.wc_1.toString() + ', trick=' + this.xc_1 + ')';
};
protoOf(Manner).hashCode = function () {
  var result = this.rc_1 == null ? 0 : this.rc_1.hashCode();
  result = imul_0(result, 31) + getNumberHashCode(this.sc_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.tc_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.uc_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.vc_1) | 0;
  result = imul_0(result, 31) + this.wc_1.hashCode() | 0;
  result = imul_0(result, 31) + this.xc_1 | 0;
  return result;
};
protoOf(Manner).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Manner))
    return false;
  if (!equals(this.rc_1, other.rc_1))
    return false;
  if (!equals(this.sc_1, other.sc_1))
    return false;
  if (!equals(this.tc_1, other.tc_1))
    return false;
  if (!equals(this.uc_1, other.uc_1))
    return false;
  if (!equals(this.vc_1, other.vc_1))
    return false;
  if (!this.wc_1.equals(other.wc_1))
    return false;
  if (!(this.xc_1 === other.xc_1))
    return false;
  return true;
};
function act(who, t, poked, cross) {
  cross = cross === VOID ? false : cross;
  _init_properties_Guest_kt__h3wbc6();
  var face = new Face();
  idle(face, who, t);
  if (cross && !(poked == null)) {
    // Inline function 'kotlin.also' call
    glare(face, who, poked);
    return face;
  }
  var since = poked == null ? -1.0 : poked - who.sc_1;
  var end = who.tc_1 + who.uc_1;
  var k = ease(since, 0.0, who.tc_1) * (1 - ease(since, end, end + 0.3));
  if (who.wc_1.equals(Call_CHEESE_getInstance()) || equals(who.rc_1, Habit_RUN_getInstance())) {
    habit(face, who, t, 1 - k);
  }
  if (setOf_0([Call_SILLY_getInstance(), Call_NAP_getInstance()]).r(who.wc_1) && (who.xc_1 % 2 | 0) === 0) {
    pose(face, 1 - k, -1.0);
  }
  switch (who.wc_1.v1_1) {
    case 0:
      pose(face, k, since);
      break;
    case 1:
      jump(face, who, since);
      break;
    case 2:
      silly(face, who, since, k);
      break;
    case 3:
      nap(face, who, since, k);
      break;
    case 4:
      serious(face, who, t, k);
      break;
    case 5:
      freeze(face, who, t, since, k);
      break;
    case 6:
      lift(face, who, t, since, k);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  if (equals(who.rc_1, Habit_HOP_getInstance())) {
    face.ge(Dial_HOP_getInstance(), 0.72 + (1 - 0.72) * k);
    face.ge(Dial_ARM_L_getInstance(), 0.5 + 0.5 * k);
    face.ge(Dial_ARM_R_getInstance(), 0.5 + 0.5 * k);
  }
  if (equals(who.rc_1, Habit_RUN_getInstance()) || equals(who.rc_1, Habit_SPY_getInstance())) {
    hurry(face, t, away(who, poked));
  }
  if (!who.wc_1.equals(Call_JUMP_getInstance())) {
    strain(face, who, since, k);
  }
  if (!(poked == null)) {
    ouch(face, poked);
  }
  return face;
}
function noises(who, from, to) {
  _init_properties_Guest_kt__h3wbc6();
  var tmp;
  if (who.wc_1.equals(Call_SERIOUS_getInstance())) {
    tmp = get_LAUGH();
  } else if (who.wc_1.equals(Call_CHEESE_getInstance())) {
    var tmp0 = get_NOISES();
    // Inline function 'kotlin.collections.get' call
    var key = who.rc_1;
    tmp = (isInterface(tmp0, KtMap) ? tmp0 : THROW_CCE()).s1(key);
  } else {
    tmp = null;
  }
  var tmp0_elvis_lhs = tmp;
  var tmp_0;
  if (tmp0_elvis_lhs == null) {
    return emptyList();
  } else {
    tmp_0 = tmp0_elvis_lhs;
  }
  var _destruct__k2r9zo = tmp_0;
  var every = _destruct__k2r9zo.b9();
  var shift = _destruct__k2r9zo.c9();
  var all = _destruct__k2r9zo.yb();
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = all.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var at = element.b9();
    // Inline function 'kotlin.math.floor' call
    var x = (to + who.vc_1 * shift - at) / every;
    var tmp_1 = Math.floor(x);
    // Inline function 'kotlin.math.floor' call
    var x_0 = (from + who.vc_1 * shift - at) / every;
    if (tmp_1 > Math.floor(x_0)) {
      destination.f(element);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var _iterator__ex2g4s_0 = destination.g();
  while (_iterator__ex2g4s_0.h()) {
    var item = _iterator__ex2g4s_0.i();
    var tmp$ret$8 = item.i9_1;
    destination_0.f(tmp$ret$8);
  }
  return destination_0;
}
function get_answer(_this__u8e3s4) {
  _init_properties_Guest_kt__h3wbc6();
  var tmp;
  switch (_this__u8e3s4.wc_1.v1_1) {
    case 0:
      tmp = equals(_this__u8e3s4.rc_1, Habit_SPY_getInstance()) ? Noise_AAH_getInstance() : Noise_CHEESE_getInstance();
      break;
    case 1:
      tmp = Noise_BOING_getInstance();
      break;
    case 2:
      tmp = (_this__u8e3s4.xc_1 % 2 | 0) === 0 ? Noise_BLEH_getInstance() : Noise_AAH_getInstance();
      break;
    case 3:
      tmp = Noise_SNORE_getInstance();
      break;
    case 4:
      tmp = Noise_HM_getInstance();
      break;
    case 5:
      tmp = Noise_BOING_getInstance();
      break;
    case 6:
      tmp = Noise_AAH_getInstance();
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
}
function ouch(face, poked) {
  _init_properties_Guest_kt__h3wbc6();
  var _index_0__fvwizt = Dial_STRETCH_getInstance();
  face.ge(_index_0__fvwizt, face.fe(_index_0__fvwizt) + (-0.26 * bump(poked, 0.0, 0.04, 0.05, 0.14) + 0.16 * bump(poked, 0.08, 0.17, 0.18, 0.32)));
  face.he(Dial_POP_getInstance(), 1.0, bump(poked, 0.0, 0.03, 0.12, 0.3));
}
function away(who, poked) {
  _init_properties_Guest_kt__h3wbc6();
  if (equals(who.rc_1, Habit_SPY_getInstance()))
    return poked == null ? 0.0 : ease(poked, 0.1, 0.6);
  if (!equals(who.rc_1, Habit_RUN_getInstance()))
    return 0.0;
  var tmp;
  if (poked == null) {
    return 1.0;
  } else {
    tmp = poked - who.sc_1;
  }
  var since = tmp;
  var end = who.tc_1 + who.uc_1;
  return 1 - ease(since, 0.0, who.tc_1) * (1 - ease(since, end, end + 0.5));
}
function idle(face, who, t) {
  _init_properties_Guest_kt__h3wbc6();
  var b = who.vc_1;
  var turn = 2.3 + b * 7.1 % 1.4;
  // Inline function 'kotlin.math.floor' call
  var x = (t + b * 9) / turn;
  var n = Math.floor(x);
  var into = t + b * 9 - n * turn;
  var from = idle$spot(b, n - 1);
  var to = idle$spot(b, n);
  var eyes = from + (to - from) * ease(into, 0.0, 0.12);
  var head = from + (to - from) * ease(into, 0.1, 0.5);
  face.ge(Dial_YAW_getInstance(), head * 0.75);
  face.ge(Dial_LOOK_X_getInstance(), coerceIn(eyes - head * 0.45, -1.0, 1.0));
  face.ge(Dial_LOOK_Y_getInstance(), idle$spot(b, n + 40) * 0.45);
  face.ge(Dial_PITCH_getInstance(), idle$spot(b, n + 80) * 0.2);
  var tmp = Dial_ROLL_getInstance();
  // Inline function 'kotlin.math.sin' call
  var x_0 = t * 0.9 + b * 6;
  var tmp$ret$1 = Math.sin(x_0);
  face.ge(tmp, tmp$ret$1 * 0.05);
  var tmp_0 = Dial_LEAN_getInstance();
  // Inline function 'kotlin.math.sin' call
  var x_1 = t * 0.7 + b * 11;
  var tmp$ret$2 = Math.sin(x_1);
  face.ge(tmp_0, tmp$ret$2 * 0.05);
  var tmp_1 = Dial_STRETCH_getInstance();
  // Inline function 'kotlin.math.sin' call
  var x_2 = t * 2.1 + b * 5;
  var tmp$ret$3 = Math.sin(x_2);
  face.ge(tmp_1, tmp$ret$3 * 0.015);
  face.ge(Dial_SMILE_getInstance(), 0.1 + 0.15 * idle$spot(b, n + 120));
  face.ge(Dial_WIDTH_getInstance(), 0.35 + 0.1 * idle$spot(b, n + 160));
  face.ge(Dial_SKEW_getInstance(), 0.3 * idle$spot(b, n + 200));
  var every = 2.9 + b * 3.7 % 1.7;
  blink(face, (t + b * 5) % every, 0.0);
}
function glare(face, who, t) {
  _init_properties_Guest_kt__h3wbc6();
  var k = bump(t, 0.0, 0.08, 1.5 - 0.25, 1.5);
  var _iterator__ex2g4s = listOf_0([to(Dial_YAW_getInstance(), 0.0), to(Dial_PITCH_getInstance(), 0.0), to(Dial_LOOK_X_getInstance(), 0.0), to(Dial_LOOK_Y_getInstance(), 0.0), to(Dial_WORRY_getInstance(), -1.0), to(Dial_BROW_getInstance(), -1.0), to(Dial_SMILE_getInstance(), -1.0), to(Dial_WIDTH_getInstance(), 0.55), to(Dial_OPEN_getInstance(), 0.0), to(Dial_TEETH_getInstance(), 0.0), to(Dial_PUFF_getInstance(), 1.0), to(Dial_LID_L_getInstance(), 0.3), to(Dial_LID_R_getInstance(), 0.3)]).g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var dial = _destruct__k2r9zo.b9();
    var to_0 = _destruct__k2r9zo.c9();
    face.he(dial, to_0, k);
  }
  var _index_0__fvwizt = Dial_ROLL_getInstance();
  var tmp = face.fe(_index_0__fvwizt);
  // Inline function 'kotlin.math.sin' call
  var x = t * 47;
  var tmp$ret$0 = Math.sin(x);
  face.ge(_index_0__fvwizt, tmp + tmp$ret$0 * 0.03 * k);
  if (equals(who.rc_1, Habit_HOP_getInstance())) {
    face.ge(Dial_HOP_getInstance(), 0.72);
  }
  ouch(face, t);
}
function habit(face, who, t, on) {
  _init_properties_Guest_kt__h3wbc6();
  if (on <= 0)
    return Unit_instance;
  var b = who.vc_1;
  var tmp0_subject = who.rc_1;
  switch (tmp0_subject == null ? -1 : tmp0_subject.v1_1) {
    case -1:
    case 1:
    case 3:
    case 10:
      break;
    case 12:
      // Inline function 'kotlin.math.sin' call

      var x = t * 2.6 + b * 9;
      var tmp$ret$0 = Math.sin(x);
      var shifty = ease(tmp$ret$0, -0.35, 0.35) * 2 - 1;
      var _iterator__ex2g4s = listOf_0([to(Dial_YAW_getInstance(), shifty * 0.16), to(Dial_PITCH_getInstance(), 0.0), to(Dial_LOOK_X_getInstance(), shifty), to(Dial_LOOK_Y_getInstance(), 0.0), to(Dial_SMILE_getInstance(), 0.7), to(Dial_WIDTH_getInstance(), 0.75), to(Dial_OPEN_getInstance(), 0.18), to(Dial_TEETH_getInstance(), 1.0), to(Dial_SKEW_getInstance(), 0.0), to(Dial_LID_L_getInstance(), 0.2), to(Dial_LID_R_getInstance(), 0.2)]).g();
      while (_iterator__ex2g4s.h()) {
        var _destruct__k2r9zo = _iterator__ex2g4s.i();
        var dial = _destruct__k2r9zo.b9();
        var to_0 = _destruct__k2r9zo.c9();
        face.he(dial, to_0, on);
      }

      var tmp = Dial_BROW_getInstance();
      // Inline function 'kotlin.math.sin' call

      var x_0 = t * 5;
      // Inline function 'kotlin.math.abs' call

      var x_1 = Math.sin(x_0);
      var tmp$ret$2 = Math.abs(x_1);
      face.ge(tmp, 0.5 * tmp$ret$2 * on);
      break;
    case 11:
      // Inline function 'kotlin.math.sin' call

      var x_2 = t * 9;
      var sob = 0.75 + 0.25 * Math.sin(x_2);
      var _iterator__ex2g4s_0 = listOf_0([to(Dial_YAW_getInstance(), 0.0), to(Dial_LOOK_X_getInstance(), 0.0), to(Dial_LID_L_getInstance(), 1.0), to(Dial_LID_R_getInstance(), 1.0), to(Dial_SQUINT_getInstance(), 1.0), to(Dial_WORRY_getInstance(), 1.0), to(Dial_BROW_getInstance(), 0.6), to(Dial_SMILE_getInstance(), -0.7), to(Dial_WIDTH_getInstance(), 1.0), to(Dial_TONGUE_getInstance(), 0.0), to(Dial_TEARS_getInstance(), 1.0)]).g();
      while (_iterator__ex2g4s_0.h()) {
        var _destruct__k2r9zo_0 = _iterator__ex2g4s_0.i();
        var dial_0 = _destruct__k2r9zo_0.b9();
        var to_1 = _destruct__k2r9zo_0.c9();
        face.he(dial_0, to_1, on);
      }

      face.he(Dial_OPEN_getInstance(), sob, on);
      var tmp_0 = Dial_WAVE_getInstance();
      // Inline function 'kotlin.comparisons.maxOf' call

      var a = face.fe(Dial_WAVE_getInstance());
      var tmp$ret$4 = Math.max(a, on);
      face.ge(tmp_0, tmp$ret$4);
      var _index_0__fvwizt = Dial_STRETCH_getInstance();
      var tmp_1 = face.fe(_index_0__fvwizt);
      // Inline function 'kotlin.math.sin' call

      var x_3 = t * 9;
      var tmp$ret$5 = Math.sin(x_3);
      face.ge(_index_0__fvwizt, tmp_1 + 0.05 * tmp$ret$5 * on);
      var tmp_2 = Dial_ROLL_getInstance();
      // Inline function 'kotlin.math.sin' call

      var x_4 = t * 4.5;
      var tmp$ret$6 = Math.sin(x_4);
      face.ge(tmp_2, 0.09 * tmp$ret$6 * on);
      break;
    case 0:
      var _iterator__ex2g4s_1 = listOf_0([to(Dial_LID_L_getInstance(), 1.0), to(Dial_LID_R_getInstance(), 1.0), to(Dial_PITCH_getInstance(), -0.6), to(Dial_YAW_getInstance(), 0.0), to(Dial_SMILE_getInstance(), 0.1), to(Dial_WIDTH_getInstance(), 0.2)]).g();
      while (_iterator__ex2g4s_1.h()) {
        var _destruct__k2r9zo_1 = _iterator__ex2g4s_1.i();
        var dial_1 = _destruct__k2r9zo_1.b9();
        var to_2 = _destruct__k2r9zo_1.c9();
        face.he(dial_1, to_2, on);
      }

      var tmp_3 = Dial_OPEN_getInstance();
      // Inline function 'kotlin.math.sin' call

      var x_5 = t * 2.6 + b * 9;
      var tmp$ret$7 = Math.sin(x_5);
      face.he(tmp_3, 0.2 + 0.2 * tmp$ret$7, on);
      face.ge(Dial_ROLL_getInstance(), 0.2 * on);
      var _index_0__fvwizt_0 = Dial_STRETCH_getInstance();
      var tmp_4 = face.fe(_index_0__fvwizt_0);
      // Inline function 'kotlin.math.sin' call

      var x_6 = t * 2.6 + b * 9;
      var tmp$ret$8 = Math.sin(x_6);
      face.ge(_index_0__fvwizt_0, tmp_4 + 0.04 * tmp$ret$8 * on);
      break;
    case 2:
      sneeze(face, (t + b * 5) % 3.2, on);
      break;
    case 4:
      var x_7 = (t + b * 5) % 3.0;
      var blow = ease(x_7, 0.2, 2.3) * (x_7 < 2.4 ? 1 : 0) * on;
      face.ge(Dial_BUBBLE_getInstance(), 0.3 * on + 0.7 * blow);
      if (x_7 < 2.4) {
        face.he(Dial_WIDTH_getInstance(), 0.05, on);
        face.he(Dial_OPEN_getInstance(), 0.12, on);
        face.he(Dial_SMILE_getInstance(), 0.0, on);
        face.ge(Dial_PUFF_getInstance(), 0.7 * bump(x_7, 0.2, 1.0, 2.0, 2.4) * on);
        face.ge(Dial_CROSS_getInstance(), ease(x_7, 1.0, 2.2) * on);
      } else {
        face.ge(Dial_POP_getInstance(), (1 - ease(x_7, 2.4, 2.9)) * on);
      }

      break;
    case 5:
      var x_8 = (t + b * 5) % 3.0;
      var k = (0.25 + 0.75 * bump(x_8, 0.0, 0.7, 1.9, 2.4)) * on;
      face.he(Dial_OPEN_getInstance(), 1.0, k);
      face.he(Dial_WIDTH_getInstance(), 0.35, k);
      face.he(Dial_SMILE_getInstance(), -0.2, k);
      face.he(Dial_TEETH_getInstance(), 0.4, k);
      face.he(Dial_LID_L_getInstance(), 1.0, ease(k, 0.2, 0.9));
      face.he(Dial_LID_R_getInstance(), 1.0, ease(k, 0.3, 1.0));
      face.he(Dial_PITCH_getInstance(), 0.7, k);
      face.he(Dial_WORRY_getInstance(), 0.8, k);
      face.ge(Dial_TONGUE_getInstance(), 0.35 * k);
      face.ge(Dial_ARM_R_getInstance(), k * 0.8);
      break;
    case 6:
      // Inline function 'kotlin.math.sin' call

      var x_9 = t * 9;
      var dig = on * (0.93 + 0.07 * Math.sin(x_9));
      face.ge(Dial_ARM_R_getInstance(), dig);
      face.he(Dial_YAW_getInstance(), 0.0, dig);
      face.he(Dial_LOOK_X_getInstance(), 0.5, dig);
      face.he(Dial_LOOK_Y_getInstance(), -0.7, dig);
      var tmp_5 = Dial_SKEW_getInstance();
      // Inline function 'kotlin.math.sin' call

      var x_10 = t * 9;
      var tmp$ret$10 = Math.sin(x_10);
      face.he(tmp_5, 0.8 + 0.2 * tmp$ret$10, dig);
      face.he(Dial_OPEN_getInstance(), 0.2, dig);
      break;
    case 7:
      var side = b < 0.5 ? -1 : 1;
      face.he(Dial_YAW_getInstance(), 0.95 * side, on);
      face.he(Dial_PITCH_getInstance(), 0.5, on);
      face.he(Dial_LOOK_X_getInstance(), 0.8 * side, on);
      face.he(Dial_LOOK_Y_getInstance(), 0.6, on);
      face.he(Dial_OPEN_getInstance(), 0.3, on);
      face.he(Dial_WIDTH_getInstance(), 0.25, on);
      face.he(Dial_SMILE_getInstance(), 0.3, on);
      break;
    case 8:
      var side_0 = b < 0.5 ? -1 : 1;
      face.he(Dial_YAW_getInstance(), 0.8 * side_0, on);
      face.he(Dial_LOOK_X_getInstance(), 0.6 * side_0, on);
      var tmp_6 = Dial_OPEN_getInstance();
      var tmp0 = face.fe(Dial_OPEN_getInstance());
      var tmp_7 = t * 13;
      // Inline function 'kotlin.math.sin' call

      var x_11 = t * 5;
      // Inline function 'kotlin.math.sin' call

      var x_12 = tmp_7 + Math.sin(x_11) * 2;
      var tmp$ret$12 = Math.sin(x_12);
      // Inline function 'kotlin.comparisons.maxOf' call

      var b_0 = on * coerceAtLeast_0(0.35 + 0.35 * tmp$ret$12, 0.0);
      var tmp$ret$13 = Math.max(tmp0, b_0);
      face.ge(tmp_6, tmp$ret$13);
      var _index_0__fvwizt_1 = Dial_WIDTH_getInstance();
      var tmp_8 = face.fe(_index_0__fvwizt_1);
      var tmp_9 = on * 0.25;
      // Inline function 'kotlin.math.sin' call

      var x_13 = t * 8.3;
      var tmp$ret$14 = Math.sin(x_13);
      face.ge(_index_0__fvwizt_1, tmp_8 + tmp_9 * tmp$ret$14);
      break;
    case 9:
      // Inline function 'kotlin.math.sin' call

      var x_14 = t * 5 + b * 9;
      var k_0 = (0.75 + 0.25 * Math.sin(x_14)) * on;
      face.ge(Dial_TONGUE_getInstance(), k_0);
      face.he(Dial_OPEN_getInstance(), 0.5, k_0);
      face.he(Dial_LID_L_getInstance(), 0.8, k_0);
      face.he(Dial_SQUINT_getInstance(), 0.5, k_0);
      face.he(Dial_CROSS_getInstance(), 1.0, k_0);
      face.he(Dial_ROLL_getInstance(), 0.2, k_0);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
}
function pose(face, k, since) {
  _init_properties_Guest_kt__h3wbc6();
  var _iterator__ex2g4s = listOf_0([to(Dial_YAW_getInstance(), 0.0), to(Dial_PITCH_getInstance(), 0.0), to(Dial_LOOK_X_getInstance(), 0.0), to(Dial_LOOK_Y_getInstance(), 0.0), to(Dial_ROLL_getInstance(), 0.0), to(Dial_LEAN_getInstance(), 0.0), to(Dial_SKEW_getInstance(), 0.0)]).g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var dial = _destruct__k2r9zo.b9();
    var to_0 = _destruct__k2r9zo.c9();
    face.he(dial, to_0, ease(k, 0.0, 0.6));
  }
  face.he(Dial_LID_L_getInstance(), 0.0, ease(k, 0.0, 0.5));
  face.he(Dial_LID_R_getInstance(), 0.0, ease(k, 0.0, 0.5));
  face.he(Dial_SMILE_getInstance(), 1.0, k);
  face.he(Dial_WIDTH_getInstance(), 0.95, k);
  face.he(Dial_OPEN_getInstance(), 0.34, k);
  face.he(Dial_TEETH_getInstance(), 1.0, k);
  face.he(Dial_BROW_getInstance(), 0.5, k);
  var _index_0__fvwizt = Dial_STRETCH_getInstance();
  face.ge(_index_0__fvwizt, face.fe(_index_0__fvwizt) + 0.05 * bump(since, 0.0, 0.2, 0.2, 0.6));
}
function jump(face, who, since) {
  _init_properties_Guest_kt__h3wbc6();
  if (since < 0)
    return Unit_instance;
  var x = since / (who.tc_1 + who.uc_1);
  var tmp;
  if (x < 1) {
    // Inline function 'kotlin.math.sin' call
    var x_0 = x * 3.141592653589793;
    tmp = Math.sin(x_0);
  } else {
    tmp = 0.0;
  }
  var up = tmp;
  pose(face, bump(x, 0.0, 0.2, 0.9, 1.3), 1.0);
  var tmp_0 = Dial_HOP_getInstance();
  // Inline function 'kotlin.comparisons.maxOf' call
  var a = face.fe(Dial_HOP_getInstance());
  var tmp$ret$1 = Math.max(a, up);
  face.ge(tmp_0, tmp$ret$1);
  var _index_0__fvwizt = Dial_STRETCH_getInstance();
  var tmp_1 = face.fe(_index_0__fvwizt);
  var tmp_2;
  if (x < 1) {
    // Inline function 'kotlin.math.abs' call
    var x_1 = x - 0.5;
    tmp_2 = 0.16 * (1 - 2 * Math.abs(x_1)) - 0.08 * x;
  } else {
    tmp_2 = 0.0;
  }
  face.ge(_index_0__fvwizt, tmp_1 + (tmp_2 - 0.24 * bump(x, 0.98, 1.04, 1.1, 1.3)));
  face.ge(Dial_ARM_L_getInstance(), up);
  face.ge(Dial_ARM_R_getInstance(), up);
  face.he(Dial_OPEN_getInstance(), 0.75, up);
  face.he(Dial_BROW_getInstance(), 1.0, up);
  face.ge(Dial_POP_getInstance(), 0.5 * up);
  var _index_0__fvwizt_0 = Dial_ROLL_getInstance();
  var tmp_3 = face.fe(_index_0__fvwizt_0);
  // Inline function 'kotlin.math.sin' call
  var x_2 = who.vc_1 * 9;
  var tmp$ret$3 = Math.sin(x_2);
  face.ge(_index_0__fvwizt_0, tmp_3 + 0.12 * tmp$ret$3 * up);
}
function silly(face, who, since, k) {
  _init_properties_Guest_kt__h3wbc6();
  if (k <= 0)
    return Unit_instance;
  var _iterator__ex2g4s = listOf_0([Dial_YAW_getInstance(), Dial_PITCH_getInstance(), Dial_LOOK_X_getInstance(), Dial_LOOK_Y_getInstance(), Dial_LID_L_getInstance(), Dial_LID_R_getInstance(), Dial_SKEW_getInstance()]).g();
  while (_iterator__ex2g4s.h()) {
    var dial = _iterator__ex2g4s.i();
    face.he(dial, 0.0, k);
  }
  // Inline function 'kotlin.math.sin' call
  var x = since * 11 + who.vc_1 * 9;
  var wag = Math.sin(x);
  switch (who.xc_1 % 5 | 0) {
    case 0:
      silly$set(face, k, [to(Dial_TONGUE_getInstance(), 1.0), to(Dial_OPEN_getInstance(), 0.6), to(Dial_WIDTH_getInstance(), 0.8), to(Dial_SMILE_getInstance(), 0.6), to(Dial_CROSS_getInstance(), 1.0), to(Dial_ROLL_getInstance(), 0.34 + wag * 0.08), to(Dial_POP_getInstance(), 0.5)]);
      break;
    case 1:
      silly$set(face, k, [to(Dial_WIDTH_getInstance(), 1.0), to(Dial_SMILE_getInstance(), 1.0), to(Dial_OPEN_getInstance(), 0.5), to(Dial_TEETH_getInstance(), 1.0), to(Dial_TONGUE_getInstance(), 0.5), to(Dial_POP_getInstance(), 1.0), to(Dial_CROSS_getInstance(), 1.0), to(Dial_BROW_getInstance(), 1.0), to(Dial_STRETCH_getInstance(), 0.3 + wag * 0.08)]);
      break;
    case 2:
      silly$set(face, k, [to(Dial_SMILE_getInstance(), 0.2), to(Dial_WIDTH_getInstance(), 0.12), to(Dial_OPEN_getInstance(), 0.35), to(Dial_TONGUE_getInstance(), 0.55), to(Dial_PUFF_getInstance(), 1.0), to(Dial_CROSS_getInstance(), 1.0), to(Dial_POP_getInstance(), 0.6), to(Dial_BROW_getInstance(), 1.0), to(Dial_ROLL_getInstance(), -0.22 + wag * 0.06), to(Dial_STRETCH_getInstance(), -0.14)]);
      break;
    case 3:
      silly$set(face, k, [to(Dial_OPEN_getInstance(), 1.0), to(Dial_WIDTH_getInstance(), 1.0), to(Dial_SMILE_getInstance(), 0.7), to(Dial_TONGUE_getInstance(), 0.7), to(Dial_POP_getInstance(), 1.0), to(Dial_BROW_getInstance(), 1.0), to(Dial_STRETCH_getInstance(), 0.12 + wag * 0.03), to(Dial_ARM_L_getInstance(), 1.0), to(Dial_ARM_R_getInstance(), 1.0)]);
      break;
    default:
      silly$set(face, k, [to(Dial_SKEW_getInstance(), -1.0), to(Dial_OPEN_getInstance(), 0.3), to(Dial_WIDTH_getInstance(), 0.7), to(Dial_TONGUE_getInstance(), 0.8), to(Dial_LID_R_getInstance(), 1.0), to(Dial_LOOK_X_getInstance(), 0.6), to(Dial_LOOK_Y_getInstance(), -0.6), to(Dial_LEAN_getInstance(), 0.14 + wag * 0.05), to(Dial_BROW_getInstance(), 0.6)]);
      break;
  }
}
function nap(face, who, since, k) {
  _init_properties_Guest_kt__h3wbc6();
  face.ge(Dial_LID_L_getInstance(), k);
  face.ge(Dial_LID_R_getInstance(), k);
  if (k <= 0)
    return Unit_instance;
  face.he(Dial_YAW_getInstance(), 0.0, k);
  face.he(Dial_ROLL_getInstance(), (who.xc_1 % 3 | 0) === 0 ? 0.2 : -0.16, k);
  face.he(Dial_SMILE_getInstance(), 0.45, k);
  face.he(Dial_WIDTH_getInstance(), 0.2, k);
  // Inline function 'kotlin.math.sin' call
  var x = since * 5 + who.vc_1 * 9;
  var snore = 0.5 + 0.5 * Math.sin(x);
  face.he(Dial_OPEN_getInstance(), 0.12 + 0.3 * snore, k);
  var _index_0__fvwizt = Dial_STRETCH_getInstance();
  face.ge(_index_0__fvwizt, face.fe(_index_0__fvwizt) + 0.05 * snore * k);
}
function serious(face, who, t, k) {
  _init_properties_Guest_kt__h3wbc6();
  // Inline function 'kotlin.math.sin' call
  var x = t * 15 + who.vc_1 * 9;
  var laugh = 0.6 + 0.4 * Math.sin(x);
  var _iterator__ex2g4s = listOf_0([to(Dial_SMILE_getInstance(), 1.0), to(Dial_WIDTH_getInstance(), 0.9), to(Dial_OPEN_getInstance(), 0.4 + 0.4 * laugh), to(Dial_TEETH_getInstance(), 1.0), to(Dial_SQUINT_getInstance(), 0.7), to(Dial_BROW_getInstance(), 0.7), to(Dial_PITCH_getInstance(), 0.25)]).g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var dial = _destruct__k2r9zo.b9();
    var to_0 = _destruct__k2r9zo.c9();
    face.he(dial, to_0, 1 - k);
  }
  var _index_0__fvwizt = Dial_STRETCH_getInstance();
  face.ge(_index_0__fvwizt, face.fe(_index_0__fvwizt) + 0.07 * laugh * (1 - k));
  var _index_0__fvwizt_0 = Dial_ROLL_getInstance();
  var tmp = face.fe(_index_0__fvwizt_0);
  // Inline function 'kotlin.math.sin' call
  var x_0 = t * 7.5 + who.vc_1 * 9;
  var tmp$ret$1 = Math.sin(x_0);
  face.ge(_index_0__fvwizt_0, tmp + 0.1 * tmp$ret$1 * (1 - k));
  var _iterator__ex2g4s_0 = listOf_0([to(Dial_YAW_getInstance(), 0.0), to(Dial_PITCH_getInstance(), 0.0), to(Dial_LOOK_X_getInstance(), 0.0), to(Dial_LOOK_Y_getInstance(), 0.0), to(Dial_LID_L_getInstance(), 0.12), to(Dial_LID_R_getInstance(), 0.12), to(Dial_ROLL_getInstance(), 0.0), to(Dial_LEAN_getInstance(), 0.0), to(Dial_SKEW_getInstance(), 0.0), to(Dial_SMILE_getInstance(), -0.35), to(Dial_WIDTH_getInstance(), 0.3), to(Dial_OPEN_getInstance(), 0.0), to(Dial_TEETH_getInstance(), 0.0), to(Dial_BROW_getInstance(), -0.4), to(Dial_STRETCH_getInstance(), 0.06)]).g();
  while (_iterator__ex2g4s_0.h()) {
    var _destruct__k2r9zo_0 = _iterator__ex2g4s_0.i();
    var dial_0 = _destruct__k2r9zo_0.b9();
    var to_1 = _destruct__k2r9zo_0.c9();
    face.he(dial_0, to_1, k);
  }
}
function freeze(face, who, t, since, k) {
  _init_properties_Guest_kt__h3wbc6();
  var beat = (k > 0 && since >= 0 ? t - since : t) * 8.5 + who.vc_1 * 6;
  var go = 1 - k;
  face.ge(Dial_MOVE_getInstance(), go);
  var tmp = Dial_LEAN_getInstance();
  // Inline function 'kotlin.math.sin' call
  var tmp$ret$0 = Math.sin(beat);
  face.ge(tmp, 0.24 * tmp$ret$0 * go + k * ((who.xc_1 % 2 | 0) === 0 ? 0.17 : -0.17));
  var tmp_0 = Dial_HOP_getInstance();
  // Inline function 'kotlin.math.sin' call
  // Inline function 'kotlin.math.abs' call
  var x = Math.sin(beat);
  var tmp$ret$2 = Math.abs(x);
  face.ge(tmp_0, 0.24 * tmp$ret$2 * go);
  var tmp_1 = Dial_ROLL_getInstance();
  var tmp_2 = -0.3;
  // Inline function 'kotlin.math.sin' call
  var tmp$ret$3 = Math.sin(beat);
  face.ge(tmp_1, tmp_2 * tmp$ret$3 * go + k * ((who.xc_1 % 2 | 0) === 0 ? -0.2 : 0.2));
  var tmp_3 = Dial_ARM_L_getInstance();
  // Inline function 'kotlin.math.sin' call
  var tmp$ret$4 = Math.sin(beat);
  face.ge(tmp_3, (0.5 + 0.5 * tmp$ret$4) * go + k * ((who.xc_1 % 3 | 0) === 0 ? 0.0 : 1.0));
  var tmp_4 = Dial_ARM_R_getInstance();
  // Inline function 'kotlin.math.sin' call
  var tmp$ret$5 = Math.sin(beat);
  face.ge(tmp_4, (0.5 - 0.5 * tmp$ret$5) * go + k * ((who.xc_1 % 3 | 0) === 1 ? 0.0 : 1.0));
  var _iterator__ex2g4s = listOf_0([to(Dial_SMILE_getInstance(), 1.0), to(Dial_WIDTH_getInstance(), 0.9), to(Dial_OPEN_getInstance(), 0.6), to(Dial_TEETH_getInstance(), 1.0), to(Dial_LID_L_getInstance(), 0.0), to(Dial_LID_R_getInstance(), 0.0)]).g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var dial = _destruct__k2r9zo.b9();
    var to_0 = _destruct__k2r9zo.c9();
    face.he(dial, to_0, 0.8 * go);
  }
  var _iterator__ex2g4s_0 = listOf_0([to(Dial_YAW_getInstance(), 0.0), to(Dial_PITCH_getInstance(), 0.0), to(Dial_LOOK_X_getInstance(), 0.0), to(Dial_LOOK_Y_getInstance(), 0.0), to(Dial_LID_L_getInstance(), 0.0), to(Dial_LID_R_getInstance(), 0.0), to(Dial_POP_getInstance(), 0.7), to(Dial_BROW_getInstance(), 0.9), to(Dial_SMILE_getInstance(), 0.2), to(Dial_WIDTH_getInstance(), 0.25), to(Dial_OPEN_getInstance(), 0.22), to(Dial_TEETH_getInstance(), 0.0)]).g();
  while (_iterator__ex2g4s_0.h()) {
    var _destruct__k2r9zo_0 = _iterator__ex2g4s_0.i();
    var dial_0 = _destruct__k2r9zo_0.b9();
    var to_1 = _destruct__k2r9zo_0.c9();
    face.he(dial_0, to_1, k);
  }
}
function lift(face, who, t, since, k) {
  _init_properties_Guest_kt__h3wbc6();
  var _iterator__ex2g4s = listOf_0([to(Dial_SMILE_getInstance(), -0.2), to(Dial_WIDTH_getInstance(), 0.4), to(Dial_WORRY_getInstance(), 0.5), to(Dial_LID_L_getInstance(), 0.35), to(Dial_LID_R_getInstance(), 0.35)]).g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var dial = _destruct__k2r9zo.b9();
    var to_0 = _destruct__k2r9zo.c9();
    face.he(dial, to_0, 1 - k);
  }
  pose(face, k, since);
  face.he(Dial_OPEN_getInstance(), 0.8, k);
  face.he(Dial_BROW_getInstance(), 1.0, k);
  face.ge(Dial_ARM_L_getInstance(), k);
  face.ge(Dial_ARM_R_getInstance(), k);
  var _index_0__fvwizt = Dial_STRETCH_getInstance();
  var tmp = face.fe(_index_0__fvwizt);
  // Inline function 'kotlin.math.sin' call
  var x = t * 9 + who.vc_1 * 9;
  var tmp$ret$0 = Math.sin(x);
  face.ge(_index_0__fvwizt, tmp + (0.05 + 0.02 * tmp$ret$0) * k);
}
function hurry(face, t, away) {
  _init_properties_Guest_kt__h3wbc6();
  if (away <= 0)
    return Unit_instance;
  var k = ease(away, 0.0, 0.1);
  var step = away < 1 ? t * 27 : t * 4;
  var tmp = Dial_HOP_getInstance();
  var tmp0 = face.fe(Dial_HOP_getInstance());
  // Inline function 'kotlin.math.sin' call
  // Inline function 'kotlin.math.abs' call
  var x = Math.sin(step);
  // Inline function 'kotlin.comparisons.maxOf' call
  var b = 0.16 * Math.abs(x) * k;
  var tmp$ret$2 = Math.max(tmp0, b);
  face.ge(tmp, tmp$ret$2);
  var tmp_0 = Dial_ROLL_getInstance();
  // Inline function 'kotlin.math.sin' call
  var tmp$ret$3 = Math.sin(step);
  face.he(tmp_0, 0.16 * tmp$ret$3, k);
  var _iterator__ex2g4s = listOf_0([to(Dial_OPEN_getInstance(), 0.6), to(Dial_WIDTH_getInstance(), 0.7), to(Dial_SMILE_getInstance(), -0.4), to(Dial_TEETH_getInstance(), 1.0), to(Dial_WORRY_getInstance(), 1.0), to(Dial_BROW_getInstance(), 1.0), to(Dial_POP_getInstance(), 0.6), to(Dial_TONGUE_getInstance(), 0.0), to(Dial_LID_L_getInstance(), 0.0), to(Dial_LID_R_getInstance(), 0.0)]).g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var dial = _destruct__k2r9zo.b9();
    var to_0 = _destruct__k2r9zo.c9();
    face.he(dial, to_0, k);
  }
}
function strain(face, who, since, k) {
  _init_properties_Guest_kt__h3wbc6();
  var end = who.tc_1 + who.uc_1;
  var w = ease(since, end - 1.0, end) * k;
  if (w <= 0)
    return Unit_instance;
  var _index_0__fvwizt = Dial_ROLL_getInstance();
  var tmp = face.fe(_index_0__fvwizt);
  // Inline function 'kotlin.math.sin' call
  var x = since * 61;
  var tmp$ret$0 = Math.sin(x);
  face.ge(_index_0__fvwizt, tmp + tmp$ret$0 * 0.05 * w);
  var _index_0__fvwizt_0 = Dial_LEAN_getInstance();
  var tmp_0 = face.fe(_index_0__fvwizt_0);
  // Inline function 'kotlin.math.sin' call
  var x_0 = since * 53;
  var tmp$ret$1 = Math.sin(x_0);
  face.ge(_index_0__fvwizt_0, tmp_0 + tmp$ret$1 * 0.03 * w);
  var tmp_1 = Dial_WAVE_getInstance();
  // Inline function 'kotlin.comparisons.maxOf' call
  var a = face.fe(Dial_WAVE_getInstance());
  var tmp$ret$2 = Math.max(a, w);
  face.ge(tmp_1, tmp$ret$2);
  face.he(Dial_WORRY_getInstance(), 1.0, w);
  face.he(Dial_BROW_getInstance(), 0.9, w);
  face.he(Dial_SQUINT_getInstance(), 0.55, w * (who.wc_1.equals(Call_CHEESE_getInstance()) ? 1.0 : 0.0));
  var tmp_2 = Dial_PUFF_getInstance();
  var tmp0 = face.fe(Dial_PUFF_getInstance());
  // Inline function 'kotlin.comparisons.maxOf' call
  var b = 0.8 * w;
  var tmp$ret$3 = Math.max(tmp0, b);
  face.ge(tmp_2, tmp$ret$3);
}
function blink(face, t, at, long) {
  long = long === VOID ? 0.0 : long;
  _init_properties_Guest_kt__h3wbc6();
  var shut = bump(t, at, at + 0.07, at + 0.13 + long, at + 0.36 + long);
  var late = bump(t, at + 0.03, at + 0.11, at + 0.12 + long, at + 0.31 + long);
  if (shut <= 0 && late <= 0)
    return Unit_instance;
  var tmp = Dial_LID_L_getInstance();
  // Inline function 'kotlin.comparisons.maxOf' call
  var a = face.fe(Dial_LID_L_getInstance());
  var tmp$ret$0 = Math.max(a, shut);
  face.ge(tmp, tmp$ret$0);
  var tmp_0 = Dial_LID_R_getInstance();
  // Inline function 'kotlin.comparisons.maxOf' call
  var a_0 = face.fe(Dial_LID_R_getInstance());
  var tmp$ret$1 = Math.max(a_0, late);
  face.ge(tmp_0, tmp$ret$1);
  face.he(Dial_LOOK_Y_getInstance(), -1.0, shut * 0.8);
}
function sneeze(face, x, on) {
  _init_properties_Guest_kt__h3wbc6();
  var up = bump(x, 0.0, 1.2, 1.35, 1.42) * on;
  // Inline function 'kotlin.math.sin' call
  var x_0 = x * 11;
  var gasp = up * (0.75 + 0.25 * Math.sin(x_0));
  face.he(Dial_PITCH_getInstance(), 0.9, gasp);
  face.he(Dial_OPEN_getInstance(), 0.75, gasp);
  face.he(Dial_WIDTH_getInstance(), 0.3, up);
  face.he(Dial_SMILE_getInstance(), -0.3, up);
  face.he(Dial_TEETH_getInstance(), 0.6, up);
  face.he(Dial_LID_L_getInstance(), 0.62, up);
  face.he(Dial_LID_R_getInstance(), 0.45, up);
  face.he(Dial_LOOK_Y_getInstance(), -0.9, up);
  face.he(Dial_WORRY_getInstance(), 1.0, up);
  face.he(Dial_BROW_getInstance(), 1.0, up);
  var _index_0__fvwizt = Dial_STRETCH_getInstance();
  face.ge(_index_0__fvwizt, face.fe(_index_0__fvwizt) + 0.14 * up);
  var choo = bump(x, 1.38, 1.45, 1.62, 2.0) * on;
  face.he(Dial_PITCH_getInstance(), -1.0, choo);
  face.he(Dial_OPEN_getInstance(), 0.85, choo);
  face.he(Dial_WIDTH_getInstance(), 1.0, choo);
  face.he(Dial_SMILE_getInstance(), -0.6, choo);
  face.he(Dial_TEETH_getInstance(), 1.0, choo);
  face.he(Dial_LID_L_getInstance(), 1.0, choo);
  face.he(Dial_LID_R_getInstance(), 1.0, choo);
  face.he(Dial_SQUINT_getInstance(), 1.0, choo);
  var tmp = Dial_WAVE_getInstance();
  // Inline function 'kotlin.comparisons.maxOf' call
  var a = face.fe(Dial_WAVE_getInstance());
  var tmp$ret$1 = Math.max(a, choo);
  face.ge(tmp, tmp$ret$1);
  var tmp_0 = Dial_TONGUE_getInstance();
  var tmp0 = face.fe(Dial_TONGUE_getInstance());
  // Inline function 'kotlin.comparisons.maxOf' call
  var b = choo * 0.5;
  var tmp$ret$2 = Math.max(tmp0, b);
  face.ge(tmp_0, tmp$ret$2);
  var _index_0__fvwizt_0 = Dial_STRETCH_getInstance();
  face.ge(_index_0__fvwizt_0, face.fe(_index_0__fvwizt_0) - 0.2 * choo);
  var _index_0__fvwizt_1 = Dial_LEAN_getInstance();
  face.ge(_index_0__fvwizt_1, face.fe(_index_0__fvwizt_1) + 0.1 * choo);
}
function idle$spot(b, k) {
  // Inline function 'kotlin.math.sin' call
  var x = k * 12.9898 + b * 78.233;
  // Inline function 'kotlin.let' call
  var x_0 = Math.sin(x) * 43758.5453;
  // Inline function 'kotlin.math.floor' call
  return (x_0 - Math.floor(x_0)) * 2 - 1;
}
function silly$set($face, $k, to) {
  // Inline function 'kotlin.collections.forEach' call
  var inductionVariable = 0;
  var last = to.length;
  while (inductionVariable < last) {
    var element = to[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var dial = element.b9();
    var value = element.c9();
    $face.he(dial, value, $k);
  }
  return Unit_instance;
}
function Habit_BLINK_getInstance() {
  static_init_2();
  return Habit_BLINK_instance;
}
function Habit_SLOW_getInstance() {
  static_init_2();
  return Habit_SLOW_instance;
}
function Habit_SNEEZE_getInstance() {
  static_init_2();
  return Habit_SNEEZE_instance;
}
function Habit_HOP_getInstance() {
  static_init_2();
  return Habit_HOP_instance;
}
function Habit_GUM_getInstance() {
  static_init_2();
  return Habit_GUM_instance;
}
function Habit_YAWN_getInstance() {
  static_init_2();
  return Habit_YAWN_instance;
}
function Habit_NOSE_getInstance() {
  static_init_2();
  return Habit_NOSE_instance;
}
function Habit_DREAM_getInstance() {
  static_init_2();
  return Habit_DREAM_instance;
}
function Habit_TALK_getInstance() {
  static_init_2();
  return Habit_TALK_instance;
}
function Habit_TONGUE_getInstance() {
  static_init_2();
  return Habit_TONGUE_instance;
}
function Habit_RUN_getInstance() {
  static_init_2();
  return Habit_RUN_instance;
}
function Habit_CRY_getInstance() {
  static_init_2();
  return Habit_CRY_instance;
}
function Habit_SPY_getInstance() {
  static_init_2();
  return Habit_SPY_instance;
}
function Call_CHEESE_getInstance() {
  static_init_3();
  return Call_CHEESE_instance;
}
function Call_JUMP_getInstance() {
  static_init_3();
  return Call_JUMP_instance;
}
function Call_SILLY_getInstance() {
  static_init_3();
  return Call_SILLY_instance;
}
function Call_NAP_getInstance() {
  static_init_3();
  return Call_NAP_instance;
}
function Call_SERIOUS_getInstance() {
  static_init_3();
  return Call_SERIOUS_instance;
}
function Call_FREEZE_getInstance() {
  static_init_3();
  return Call_FREEZE_instance;
}
function Call_LIFT_getInstance() {
  static_init_3();
  return Call_LIFT_instance;
}
function Noise_WAH_getInstance() {
  static_init_4();
  return Noise_WAH_instance;
}
function Noise_AH_getInstance() {
  static_init_4();
  return Noise_AH_instance;
}
function Noise_AAH_getInstance() {
  static_init_4();
  return Noise_AAH_instance;
}
function Noise_CHOO_getInstance() {
  static_init_4();
  return Noise_CHOO_instance;
}
function Noise_POP_getInstance() {
  static_init_4();
  return Noise_POP_instance;
}
function Noise_BOING_getInstance() {
  static_init_4();
  return Noise_BOING_instance;
}
function Noise_YAWN_getInstance() {
  static_init_4();
  return Noise_YAWN_instance;
}
function Noise_BABBLE_getInstance() {
  static_init_4();
  return Noise_BABBLE_instance;
}
function Noise_BLEH_getInstance() {
  static_init_4();
  return Noise_BLEH_instance;
}
function Noise_SNORE_getInstance() {
  static_init_4();
  return Noise_SNORE_instance;
}
function Noise_CHEESE_getInstance() {
  static_init_4();
  return Noise_CHEESE_instance;
}
function Noise_HA_getInstance() {
  static_init_4();
  return Noise_HA_instance;
}
function Noise_HM_getInstance() {
  static_init_4();
  return Noise_HM_instance;
}
var properties_initialized_Guest_kt_1ll53c;
function _init_properties_Guest_kt__h3wbc6() {
  if (!properties_initialized_Guest_kt_1ll53c) {
    properties_initialized_Guest_kt_1ll53c = true;
    NOISES = mapOf_0([to(Habit_SNEEZE_getInstance(), new Triple(3.2, 5.0, listOf_0([to(0.1, Noise_AH_getInstance()), to(0.65, Noise_AAH_getInstance()), to(1.38, Noise_CHOO_getInstance())]))), to(Habit_GUM_getInstance(), new Triple(3.0, 5.0, listOf(to(2.4, Noise_POP_getInstance())))), to(Habit_YAWN_getInstance(), new Triple(3.0, 5.0, listOf(to(0.1, Noise_YAWN_getInstance())))), to(Habit_CRY_getInstance(), new Triple(1.4, 0.0, listOf(to(0.0, Noise_WAH_getInstance())))), to(Habit_TALK_getInstance(), new Triple(0.21, 5.0, listOf(to(0.0, Noise_BABBLE_getInstance()))))]);
    LAUGH = new Triple(1.3, 5.0, listOf_0([to(0.0, Noise_HA_getInstance()), to(0.17, Noise_HA_getInstance()), to(0.34, Noise_HA_getInstance())]));
  }
}
function get_TRIMS() {
  _init_properties_Look_kt__3w9ku7();
  return TRIMS;
}
var TRIMS;
function get_HAIR() {
  _init_properties_Look_kt__3w9ku7();
  return HAIR;
}
var HAIR;
function get_HOW() {
  _init_properties_Look_kt__3w9ku7();
  return HOW;
}
var HOW;
function get_WHAT() {
  _init_properties_Look_kt__3w9ku7();
  return WHAT;
}
var WHAT;
var static_init_called_5;
function static_init_5() {
  if (static_init_called_5)
    return Unit_instance;
  static_init_called_5 = true;
  Top_NONE_instance = new Top('NONE', 0);
  Top_CAP_instance = new Top('CAP', 1);
  Top_BEANIE_instance = new Top('BEANIE', 2);
  Top_HEADSET_instance = new Top('HEADSET', 3);
  Top_TUFT_instance = new Top('TUFT', 4);
  Top_HORNS_instance = new Top('HORNS', 5);
  Top_ANTENNA_instance = new Top('ANTENNA', 6);
  Top_BOW_instance = new Top('BOW', 7);
  Top_EARS_instance = new Top('EARS', 8);
  Top_MOP_instance = new Top('MOP', 9);
  Top_SPIKES_instance = new Top('SPIKES', 10);
  Top_BUN_instance = new Top('BUN', 11);
  Top_PARTY_instance = new Top('PARTY', 12);
  Top_FLOWER_instance = new Top('FLOWER', 13);
}
var Top_NONE_instance;
var Top_CAP_instance;
var Top_BEANIE_instance;
var Top_HEADSET_instance;
var Top_TUFT_instance;
var Top_HORNS_instance;
var Top_ANTENNA_instance;
var Top_BOW_instance;
var Top_EARS_instance;
var Top_MOP_instance;
var Top_SPIKES_instance;
var Top_BUN_instance;
var Top_PARTY_instance;
var Top_FLOWER_instance;
function values_2() {
  static_init_5();
  return [Top_NONE_getInstance(), Top_CAP_getInstance(), Top_BEANIE_getInstance(), Top_HEADSET_getInstance(), Top_TUFT_getInstance(), Top_HORNS_getInstance(), Top_ANTENNA_getInstance(), Top_BOW_getInstance(), Top_EARS_getInstance(), Top_MOP_getInstance(), Top_SPIKES_getInstance(), Top_BUN_getInstance(), Top_PARTY_getInstance(), Top_FLOWER_getInstance()];
}
function get_entries_2() {
  static_init_5();
  if ($ENTRIES_2 == null)
    $ENTRIES_2 = enumEntries(values_2());
  return $ENTRIES_2;
}
var $ENTRIES_2;
function Top(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function name(seed) {
  _init_properties_Look_kt__3w9ku7();
  var rng = new Rng(seed ^ 12059);
  return rng.id(get_HOW()) + ' ' + rng.id(get_WHAT()) + ' ' + number(seed);
}
function Look(shape, skin, height, head, base, eye, gap, nose, top, trim, shirt, number, teeth, glasses, disguise) {
  disguise = disguise === VOID ? null : disguise;
  this.jd_1 = shape;
  this.kd_1 = skin;
  this.ld_1 = height;
  this.md_1 = head;
  this.nd_1 = base;
  this.od_1 = eye;
  this.pd_1 = gap;
  this.qd_1 = nose;
  this.rd_1 = top;
  this.sd_1 = trim;
  this.td_1 = shirt;
  this.ud_1 = number;
  this.vd_1 = teeth;
  this.wd_1 = glasses;
  this.xd_1 = disguise;
}
protoOf(Look).je = function (shape, skin, height, head, base, eye, gap, nose, top, trim, shirt, number, teeth, glasses, disguise) {
  return new Look(shape, skin, height, head, base, eye, gap, nose, top, trim, shirt, number, teeth, glasses, disguise);
};
protoOf(Look).yd = function (shape, skin, height, head, base, eye, gap, nose, top, trim, shirt, number, teeth, glasses, disguise, $super) {
  shape = shape === VOID ? this.jd_1 : shape;
  skin = skin === VOID ? this.kd_1 : skin;
  height = height === VOID ? this.ld_1 : height;
  head = head === VOID ? this.md_1 : head;
  base = base === VOID ? this.nd_1 : base;
  eye = eye === VOID ? this.od_1 : eye;
  gap = gap === VOID ? this.pd_1 : gap;
  nose = nose === VOID ? this.qd_1 : nose;
  top = top === VOID ? this.rd_1 : top;
  trim = trim === VOID ? this.sd_1 : trim;
  shirt = shirt === VOID ? this.td_1 : shirt;
  number = number === VOID ? this.ud_1 : number;
  teeth = teeth === VOID ? this.vd_1 : teeth;
  glasses = glasses === VOID ? this.wd_1 : glasses;
  disguise = disguise === VOID ? this.xd_1 : disguise;
  return $super === VOID ? this.je(shape, skin, height, head, base, eye, gap, nose, top, trim, shirt, number, teeth, glasses, disguise) : $super.je.call(this, shape, skin, height, head, base, eye, gap, nose, top, trim, shirt, number, teeth, glasses, disguise);
};
protoOf(Look).toString = function () {
  return 'Look(shape=' + this.jd_1.toString() + ', skin=' + this.kd_1.toString() + ', height=' + this.ld_1 + ', head=' + this.md_1 + ', base=' + this.nd_1 + ', eye=' + this.od_1 + ', gap=' + this.pd_1 + ', nose=' + this.qd_1.toString() + ', top=' + this.rd_1.toString() + ', trim=' + this.sd_1 + ', shirt=' + toString_0(this.td_1) + ', number=' + this.ud_1 + ', teeth=' + this.vd_1.toString() + ', glasses=' + this.wd_1 + ', disguise=' + toString_0(this.xd_1) + ')';
};
protoOf(Look).hashCode = function () {
  var result = this.jd_1.hashCode();
  result = imul_0(result, 31) + this.kd_1.hashCode() | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ld_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.md_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.nd_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.od_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.pd_1) | 0;
  result = imul_0(result, 31) + this.qd_1.hashCode() | 0;
  result = imul_0(result, 31) + this.rd_1.hashCode() | 0;
  result = imul_0(result, 31) + getStringHashCode(this.sd_1) | 0;
  result = imul_0(result, 31) + (this.td_1 == null ? 0 : this.td_1.hashCode()) | 0;
  result = imul_0(result, 31) + this.ud_1 | 0;
  result = imul_0(result, 31) + this.vd_1.hashCode() | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.wd_1) | 0;
  result = imul_0(result, 31) + (this.xd_1 == null ? 0 : this.xd_1.hashCode()) | 0;
  return result;
};
protoOf(Look).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Look))
    return false;
  if (!this.jd_1.equals(other.jd_1))
    return false;
  if (!this.kd_1.equals(other.kd_1))
    return false;
  if (!equals(this.ld_1, other.ld_1))
    return false;
  if (!equals(this.md_1, other.md_1))
    return false;
  if (!equals(this.nd_1, other.nd_1))
    return false;
  if (!equals(this.od_1, other.od_1))
    return false;
  if (!equals(this.pd_1, other.pd_1))
    return false;
  if (!this.qd_1.equals(other.qd_1))
    return false;
  if (!this.rd_1.equals(other.rd_1))
    return false;
  if (!(this.sd_1 === other.sd_1))
    return false;
  if (!equals(this.td_1, other.td_1))
    return false;
  if (!(this.ud_1 === other.ud_1))
    return false;
  if (!this.vd_1.equals(other.vd_1))
    return false;
  if (!(this.wd_1 === other.wd_1))
    return false;
  if (!equals(this.xd_1, other.xd_1))
    return false;
  return true;
};
function look(seed, size, shirt) {
  size = size === VOID ? null : size;
  shirt = shirt === VOID ? null : shirt;
  _init_properties_Look_kt__3w9ku7();
  var rng = new Rng(seed);
  var shape;
  switch (size == null ? -1 : size.v1_1) {
    case 0:
      shape = Shape_BALL_getInstance();
      break;
    case 2:
      shape = Shape_BEAN_getInstance();
      break;
    default:
      shape = rng.id(get_entries_5());
      break;
  }
  var tmp;
  switch (shape.v1_1) {
    case 4:
      tmp = rng.zd(138.0, 158.0);
      break;
    case 0:
      tmp = rng.zd(164.0, 200.0);
      break;
    case 3:
      tmp = rng.zd(188.0, 214.0);
      break;
    case 2:
      tmp = rng.zd(176.0, 226.0);
      break;
    case 1:
      tmp = rng.zd(248.0, 278.0);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  var height = tmp;
  var head;
  switch (shape.v1_1) {
    case 1:
      head = rng.zd(52.0, 58.0);
      break;
    case 4:
      head = rng.zd(60.0, 67.0);
      break;
    case 2:
      head = rng.zd(60.0, 74.0);
      break;
    default:
      head = rng.zd(56.0, 63.0);
      break;
  }
  var team = shirt == null ? rng.id(get_entries_3()) : shirt;
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = get_entries_4();
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (!(element.oe_1 === team.se_1)) {
      destination.f(element);
    }
  }
  var skin = rng.id(destination);
  var eye = head * rng.zd(0.29, 0.45);
  var top = rng.id(get_entries_2());
  var tmp0_0 = shape.v1_1;
  var tmp_0 = head * (tmp0_0 === 1 ? 0.95 : tmp0_0 === 3 ? 1.2 : tmp0_0 === 4 ? 1.06 : 1.04);
  var tmp0_1 = eye / head * 1.02;
  // Inline function 'kotlin.comparisons.maxOf' call
  var b = rng.zd(0.34, 0.46);
  var tmp$ret$3 = Math.max(tmp0_1, b);
  return new Look(shape, skin, height, head, tmp_0, eye, tmp$ret$3, rng.id(get_entries_7()), top, rng.id(top.equals(Top_MOP_getInstance()) || top.equals(Top_BUN_getInstance()) ? get_HAIR() : get_TRIMS()), !(shirt == null) || rng.ae() < 0.7 ? team : null, 1 + rng.hd(99) | 0, rng.id(get_entries_8()), rng.ae() < 0.16);
}
function number(seed) {
  _init_properties_Look_kt__3w9ku7();
  return 1 + (seed % 99 | 0) | 0;
}
var static_init_called_6;
function static_init_6() {
  if (static_init_called_6)
    return Unit_instance;
  static_init_called_6 = true;
  Shirt_BLUE_instance = new Shirt('BLUE', 0, '#2f6df0', 3);
  Shirt_RED_instance = new Shirt('RED', 1, '#f2405d', 0);
  Shirt_GREEN_instance = new Shirt('GREEN', 2, '#17a673', 2);
  Shirt_VIOLET_instance = new Shirt('VIOLET', 3, '#7a45d6', 3);
  Shirt_ORANGE_instance = new Shirt('ORANGE', 4, '#f4801f', 0);
  Shirt_BLACK_instance = new Shirt('BLACK', 5, '#38315c', 5);
  Shirt_SKY_instance = new Shirt('SKY', 6, '#2aa5e8', 3);
}
var Shirt_BLUE_instance;
var Shirt_RED_instance;
var Shirt_GREEN_instance;
var Shirt_VIOLET_instance;
var Shirt_ORANGE_instance;
var Shirt_BLACK_instance;
var Shirt_SKY_instance;
function values_3() {
  static_init_6();
  return [Shirt_BLUE_getInstance(), Shirt_RED_getInstance(), Shirt_GREEN_getInstance(), Shirt_VIOLET_getInstance(), Shirt_ORANGE_getInstance(), Shirt_BLACK_getInstance(), Shirt_SKY_getInstance()];
}
function get_entries_3() {
  static_init_6();
  if ($ENTRIES_3 == null)
    $ENTRIES_3 = enumEntries(values_3());
  return $ENTRIES_3;
}
var $ENTRIES_3;
function Shirt(name, ordinal, color, family) {
  Enum.call(this, name, ordinal);
  this.re_1 = color;
  this.se_1 = family;
}
var static_init_called_7;
function static_init_7() {
  if (static_init_called_7)
    return Unit_instance;
  static_init_called_7 = true;
  Skin_ORANGE_instance = new Skin('ORANGE', 0, '#ff8a5c', '#ee6c3c', 0);
  Skin_TEAL_instance = new Skin('TEAL', 1, '#5cc9b2', '#3dac95', 2);
  Skin_YELLOW_instance = new Skin('YELLOW', 2, '#ffc94d', '#eda821', 1);
  Skin_VIOLET_instance = new Skin('VIOLET', 3, '#8f86f2', '#7065dd', 3);
  Skin_PINK_instance = new Skin('PINK', 4, '#ff9ac6', '#ee74ab', 0);
  Skin_GREEN_instance = new Skin('GREEN', 5, '#9bd45a', '#7cb93c', 2);
  Skin_CREAM_instance = new Skin('CREAM', 6, '#f5e3c4', '#dcc39a', 5);
  Skin_BLUE_instance = new Skin('BLUE', 7, '#62b9f5', '#3f9be0', 3);
  Skin_BROWN_instance = new Skin('BROWN', 8, '#c98f6b', '#ae7350', 4);
  Skin_LILAC_instance = new Skin('LILAC', 9, '#d9a5f0', '#bf85db', 3);
  Skin_GREY_instance = new Skin('GREY', 10, '#aab4cf', '#8b96b6', 4);
  Skin_LEMON_instance = new Skin('LEMON', 11, '#e9e26a', '#cdc443', 1);
}
var Skin_ORANGE_instance;
var Skin_TEAL_instance;
var Skin_YELLOW_instance;
var Skin_VIOLET_instance;
var Skin_PINK_instance;
var Skin_GREEN_instance;
var Skin_CREAM_instance;
var Skin_BLUE_instance;
var Skin_BROWN_instance;
var Skin_LILAC_instance;
var Skin_GREY_instance;
var Skin_LEMON_instance;
function values_4() {
  static_init_7();
  return [Skin_ORANGE_getInstance(), Skin_TEAL_getInstance(), Skin_YELLOW_getInstance(), Skin_VIOLET_getInstance(), Skin_PINK_getInstance(), Skin_GREEN_getInstance(), Skin_CREAM_getInstance(), Skin_BLUE_getInstance(), Skin_BROWN_getInstance(), Skin_LILAC_getInstance(), Skin_GREY_getInstance(), Skin_LEMON_getInstance()];
}
function get_entries_4() {
  static_init_7();
  if ($ENTRIES_4 == null)
    $ENTRIES_4 = enumEntries(values_4());
  return $ENTRIES_4;
}
var $ENTRIES_4;
function Skin(name, ordinal, color, shade, family) {
  Enum.call(this, name, ordinal);
  this.me_1 = color;
  this.ne_1 = shade;
  this.oe_1 = family;
}
var static_init_called_8;
function static_init_8() {
  if (static_init_called_8)
    return Unit_instance;
  static_init_called_8 = true;
  Shape_DROP_instance = new Shape('DROP', 0);
  Shape_BEAN_instance = new Shape('BEAN', 1);
  Shape_BLOCK_instance = new Shape('BLOCK', 2);
  Shape_PEAK_instance = new Shape('PEAK', 3);
  Shape_BALL_instance = new Shape('BALL', 4);
}
var Shape_DROP_instance;
var Shape_BEAN_instance;
var Shape_BLOCK_instance;
var Shape_PEAK_instance;
var Shape_BALL_instance;
function values_5() {
  static_init_8();
  return [Shape_DROP_getInstance(), Shape_BEAN_getInstance(), Shape_BLOCK_getInstance(), Shape_PEAK_getInstance(), Shape_BALL_getInstance()];
}
function get_entries_5() {
  static_init_8();
  if ($ENTRIES_5 == null)
    $ENTRIES_5 = enumEntries(values_5());
  return $ENTRIES_5;
}
var $ENTRIES_5;
function Shape(name, ordinal) {
  Enum.call(this, name, ordinal);
}
var static_init_called_9;
function static_init_9() {
  if (static_init_called_9)
    return Unit_instance;
  static_init_called_9 = true;
  Disguise_MOUSTACHE_instance = new Disguise('MOUSTACHE', 0);
  Disguise_GLASSES_instance = new Disguise('GLASSES', 1);
  Disguise_BAG_instance = new Disguise('BAG', 2);
}
var Disguise_MOUSTACHE_instance;
var Disguise_GLASSES_instance;
var Disguise_BAG_instance;
function values_6() {
  static_init_9();
  return [Disguise_MOUSTACHE_getInstance(), Disguise_GLASSES_getInstance(), Disguise_BAG_getInstance()];
}
function get_entries_6() {
  static_init_9();
  if ($ENTRIES_6 == null)
    $ENTRIES_6 = enumEntries(values_6());
  return $ENTRIES_6;
}
var $ENTRIES_6;
function Disguise(name, ordinal) {
  Enum.call(this, name, ordinal);
}
var static_init_called_10;
function static_init_10() {
  if (static_init_called_10)
    return Unit_instance;
  static_init_called_10 = true;
  Nose_BULB_instance = new Nose('BULB', 0);
  Nose_SNOUT_instance = new Nose('SNOUT', 1);
  Nose_DROOP_instance = new Nose('DROOP', 2);
  Nose_DOT_instance = new Nose('DOT', 3);
  Nose_BEAK_instance = new Nose('BEAK', 4);
}
var Nose_BULB_instance;
var Nose_SNOUT_instance;
var Nose_DROOP_instance;
var Nose_DOT_instance;
var Nose_BEAK_instance;
function values_7() {
  static_init_10();
  return [Nose_BULB_getInstance(), Nose_SNOUT_getInstance(), Nose_DROOP_getInstance(), Nose_DOT_getInstance(), Nose_BEAK_getInstance()];
}
function get_entries_7() {
  static_init_10();
  if ($ENTRIES_7 == null)
    $ENTRIES_7 = enumEntries(values_7());
  return $ENTRIES_7;
}
var $ENTRIES_7;
function Nose(name, ordinal) {
  Enum.call(this, name, ordinal);
}
var static_init_called_11;
function static_init_11() {
  if (static_init_called_11)
    return Unit_instance;
  static_init_called_11 = true;
  Teeth_PLAIN_instance = new Teeth('PLAIN', 0);
  Teeth_MANY_instance = new Teeth('MANY', 1);
  Teeth_GAP_instance = new Teeth('GAP', 2);
  Teeth_BUCK_instance = new Teeth('BUCK', 3);
  Teeth_FANGS_instance = new Teeth('FANGS', 4);
}
var Teeth_PLAIN_instance;
var Teeth_MANY_instance;
var Teeth_GAP_instance;
var Teeth_BUCK_instance;
var Teeth_FANGS_instance;
function values_8() {
  static_init_11();
  return [Teeth_PLAIN_getInstance(), Teeth_MANY_getInstance(), Teeth_GAP_getInstance(), Teeth_BUCK_getInstance(), Teeth_FANGS_getInstance()];
}
function get_entries_8() {
  static_init_11();
  if ($ENTRIES_8 == null)
    $ENTRIES_8 = enumEntries(values_8());
  return $ENTRIES_8;
}
var $ENTRIES_8;
function Teeth(name, ordinal) {
  Enum.call(this, name, ordinal);
}
var static_init_called_12;
function static_init_12() {
  if (static_init_called_12)
    return Unit_instance;
  static_init_called_12 = true;
  Size_SMALL_instance = new Size('SMALL', 0);
  Size_MIDDLE_instance = new Size('MIDDLE', 1);
  Size_TALL_instance = new Size('TALL', 2);
}
var Size_SMALL_instance;
var Size_MIDDLE_instance;
var Size_TALL_instance;
function Size(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function size(shape) {
  _init_properties_Look_kt__3w9ku7();
  switch (shape.v1_1) {
    case 4:
      return Size_SMALL_getInstance();
    case 1:
      return Size_TALL_getInstance();
    default:
      return Size_MIDDLE_getInstance();
  }
}
function Top_NONE_getInstance() {
  static_init_5();
  return Top_NONE_instance;
}
function Top_CAP_getInstance() {
  static_init_5();
  return Top_CAP_instance;
}
function Top_BEANIE_getInstance() {
  static_init_5();
  return Top_BEANIE_instance;
}
function Top_HEADSET_getInstance() {
  static_init_5();
  return Top_HEADSET_instance;
}
function Top_TUFT_getInstance() {
  static_init_5();
  return Top_TUFT_instance;
}
function Top_HORNS_getInstance() {
  static_init_5();
  return Top_HORNS_instance;
}
function Top_ANTENNA_getInstance() {
  static_init_5();
  return Top_ANTENNA_instance;
}
function Top_BOW_getInstance() {
  static_init_5();
  return Top_BOW_instance;
}
function Top_EARS_getInstance() {
  static_init_5();
  return Top_EARS_instance;
}
function Top_MOP_getInstance() {
  static_init_5();
  return Top_MOP_instance;
}
function Top_SPIKES_getInstance() {
  static_init_5();
  return Top_SPIKES_instance;
}
function Top_BUN_getInstance() {
  static_init_5();
  return Top_BUN_instance;
}
function Top_PARTY_getInstance() {
  static_init_5();
  return Top_PARTY_instance;
}
function Top_FLOWER_getInstance() {
  static_init_5();
  return Top_FLOWER_instance;
}
function Shirt_BLUE_getInstance() {
  static_init_6();
  return Shirt_BLUE_instance;
}
function Shirt_RED_getInstance() {
  static_init_6();
  return Shirt_RED_instance;
}
function Shirt_GREEN_getInstance() {
  static_init_6();
  return Shirt_GREEN_instance;
}
function Shirt_VIOLET_getInstance() {
  static_init_6();
  return Shirt_VIOLET_instance;
}
function Shirt_ORANGE_getInstance() {
  static_init_6();
  return Shirt_ORANGE_instance;
}
function Shirt_BLACK_getInstance() {
  static_init_6();
  return Shirt_BLACK_instance;
}
function Shirt_SKY_getInstance() {
  static_init_6();
  return Shirt_SKY_instance;
}
function Skin_ORANGE_getInstance() {
  static_init_7();
  return Skin_ORANGE_instance;
}
function Skin_TEAL_getInstance() {
  static_init_7();
  return Skin_TEAL_instance;
}
function Skin_YELLOW_getInstance() {
  static_init_7();
  return Skin_YELLOW_instance;
}
function Skin_VIOLET_getInstance() {
  static_init_7();
  return Skin_VIOLET_instance;
}
function Skin_PINK_getInstance() {
  static_init_7();
  return Skin_PINK_instance;
}
function Skin_GREEN_getInstance() {
  static_init_7();
  return Skin_GREEN_instance;
}
function Skin_CREAM_getInstance() {
  static_init_7();
  return Skin_CREAM_instance;
}
function Skin_BLUE_getInstance() {
  static_init_7();
  return Skin_BLUE_instance;
}
function Skin_BROWN_getInstance() {
  static_init_7();
  return Skin_BROWN_instance;
}
function Skin_LILAC_getInstance() {
  static_init_7();
  return Skin_LILAC_instance;
}
function Skin_GREY_getInstance() {
  static_init_7();
  return Skin_GREY_instance;
}
function Skin_LEMON_getInstance() {
  static_init_7();
  return Skin_LEMON_instance;
}
function Shape_DROP_getInstance() {
  static_init_8();
  return Shape_DROP_instance;
}
function Shape_BEAN_getInstance() {
  static_init_8();
  return Shape_BEAN_instance;
}
function Shape_BLOCK_getInstance() {
  static_init_8();
  return Shape_BLOCK_instance;
}
function Shape_PEAK_getInstance() {
  static_init_8();
  return Shape_PEAK_instance;
}
function Shape_BALL_getInstance() {
  static_init_8();
  return Shape_BALL_instance;
}
function Disguise_MOUSTACHE_getInstance() {
  static_init_9();
  return Disguise_MOUSTACHE_instance;
}
function Disguise_GLASSES_getInstance() {
  static_init_9();
  return Disguise_GLASSES_instance;
}
function Disguise_BAG_getInstance() {
  static_init_9();
  return Disguise_BAG_instance;
}
function Nose_BULB_getInstance() {
  static_init_10();
  return Nose_BULB_instance;
}
function Nose_SNOUT_getInstance() {
  static_init_10();
  return Nose_SNOUT_instance;
}
function Nose_DROOP_getInstance() {
  static_init_10();
  return Nose_DROOP_instance;
}
function Nose_DOT_getInstance() {
  static_init_10();
  return Nose_DOT_instance;
}
function Nose_BEAK_getInstance() {
  static_init_10();
  return Nose_BEAK_instance;
}
function Teeth_PLAIN_getInstance() {
  static_init_11();
  return Teeth_PLAIN_instance;
}
function Teeth_MANY_getInstance() {
  static_init_11();
  return Teeth_MANY_instance;
}
function Teeth_GAP_getInstance() {
  static_init_11();
  return Teeth_GAP_instance;
}
function Teeth_BUCK_getInstance() {
  static_init_11();
  return Teeth_BUCK_instance;
}
function Teeth_FANGS_getInstance() {
  static_init_11();
  return Teeth_FANGS_instance;
}
function Size_SMALL_getInstance() {
  static_init_12();
  return Size_SMALL_instance;
}
function Size_MIDDLE_getInstance() {
  static_init_12();
  return Size_MIDDLE_instance;
}
function Size_TALL_getInstance() {
  static_init_12();
  return Size_TALL_instance;
}
var properties_initialized_Look_kt_8s0e2n;
function _init_properties_Look_kt__3w9ku7() {
  if (!properties_initialized_Look_kt_8s0e2n) {
    properties_initialized_Look_kt_8s0e2n = true;
    TRIMS = listOf_0(['#2f6df0', '#f2405d', '#ffd23f', '#17a673', '#7a45d6', '#f4801f', '#fff5e0', '#ff8fc0']);
    HAIR = listOf_0(['#8a4b2a', '#3a3159', '#e8a33a', '#d8482f', '#f7f0dc']);
    HOW = listOf_0(['Sleepy', 'Sunny', 'Wobbly', 'Grumpy', 'Tiny', 'Loud', 'Lucky', 'Fuzzy', 'Salty', 'Speedy', 'Shy', 'Fancy', 'Dizzy', 'Cheeky', 'Chilly', 'Bouncy', 'Jolly', 'Rusty', 'Sneaky', 'Zesty', 'Clumsy', 'Mighty', 'Nifty', 'Rowdy', 'Silky', 'Spicy', 'Swift', 'Witty', 'Dusty', 'Frosty', 'Gentle', 'Peppy']);
    WHAT = listOf_0(['Waffle', 'Pickle', 'Noodle', 'Muffin', 'Turnip', 'Biscuit', 'Pretzel', 'Radish', 'Dumpling', 'Taco', 'Mango', 'Pancake', 'Button', 'Nugget', 'Sprout', 'Teapot', 'Bagel', 'Beetle', 'Cactus', 'Cookie', 'Crumpet', 'Donut', 'Gherkin', 'Kettle', 'Lemon', 'Onion', 'Pebble', 'Pudding', 'Rocket', 'Sardine', 'Truffle', 'Walnut']);
  }
}
var static_init_called_13;
function static_init_13() {
  if (static_init_called_13)
    return Unit_instance;
  static_init_called_13 = true;
  Level_LOW_instance = new Level('LOW', 0, 1);
  Level_MEDIUM_instance = new Level('MEDIUM', 1, 0);
}
var Level_LOW_instance;
var Level_MEDIUM_instance;
function room($this, version) {
  var bits = imul_0(imul_0(16, version) + 128 | 0, version) + 64 | 0;
  if (version >= 2) {
    var count = (version / 7 | 0) + 2 | 0;
    bits = bits - (imul_0(imul_0(25, count) - 10 | 0, count) - 55 | 0) | 0;
    if (version >= 7)
      bits = bits - 36 | 0;
  }
  return bits;
}
function capacity($this, version, level) {
  return imul_0((room($this, version) / 8 | 0) - imul_0(getValue($this.ve_1, level)[version], getValue($this.we_1, level)[version]) | 0, 8);
}
function pack_0($this, text, version) {
  // Inline function 'kotlin.apply' call
  var this_0 = new BitWriter();
  var at = 0;
  while (at < text.length) {
    var dense = denseFrom(Companion_getInstance_12(), text, at);
    if (dense >= 16) {
      this_0.ac(2, 4);
      this_0.ac(dense, version < 10 ? 9 : version < 27 ? 11 : 13);
      var _iterator__ex2g4s = chunked(substring(text, at, at + dense | 0), 2).g();
      while (_iterator__ex2g4s.h()) {
        var pair = _iterator__ex2g4s.i();
        if (pair.length === 2) {
          this_0.ac(imul_0(indexOf_3('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:', charCodeAt(pair, 0)), 45) + indexOf_3('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:', charCodeAt(pair, 1)) | 0, 11);
        } else {
          this_0.ac(indexOf_3('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:', charCodeAt(pair, 0)), 6);
        }
      }
      at = at + dense | 0;
    } else {
      var end = at;
      while (end < text.length && denseFrom(Companion_getInstance_12(), text, end) < 16) {
        end = end + 1 | 0;
      }
      var bytes = encodeToByteArray(substring(text, at, end));
      this_0.ac(4, 4);
      this_0.ac(bytes.length, version < 10 ? 8 : 16);
      var inductionVariable = 0;
      var last = bytes.length;
      while (inductionVariable < last) {
        var b = bytes[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        this_0.ac(b & 255, 8);
      }
      at = end;
    }
  }
  return this_0;
}
function denseFrom($this, text, from) {
  var end = from;
  while (end < text.length && contains_0('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:', charCodeAt(text, end))) {
    end = end + 1 | 0;
  }
  return end - from | 0;
}
function times($this, x, y) {
  var z = 0;
  var inductionVariable = 7;
  if (0 <= inductionVariable)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + -1 | 0;
      z = z << 1 ^ imul_0(z >>> 7 | 0, 285);
      z = z ^ imul_0((y >>> i | 0) & 1, x);
    }
     while (0 <= inductionVariable);
  return z;
}
function divisor($this, degree) {
  var result = new Int32Array(degree);
  result[degree - 1 | 0] = 1;
  var root = 1;
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < degree)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var inductionVariable_0 = 0;
      var last = result.length - 1 | 0;
      if (inductionVariable_0 <= last)
        do {
          var j = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          result[j] = times(Companion_getInstance_12(), result[j], root);
          if ((j + 1 | 0) < result.length) {
            result[j] = result[j] ^ result[j + 1 | 0];
          }
        }
         while (inductionVariable_0 <= last);
      root = times(Companion_getInstance_12(), root, 2);
    }
     while (inductionVariable < degree);
  return result;
}
function remainder($this, data, divisor) {
  var rest = new Int32Array(divisor.length);
  var inductionVariable = 0;
  var last = data.length;
  while (inductionVariable < last) {
    var b = data[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var factor = b & 255 ^ rest[0];
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = rest.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = rest;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, rest, 0, 1, endIndex);
    rest[get_lastIndex_0(rest)] = 0;
    var inductionVariable_0 = 0;
    var last_0 = rest.length - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var i = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        rest[i] = rest[i] ^ times($this, divisor[i], factor);
      }
       while (inductionVariable_0 <= last_0);
  }
  var tmp_0 = 0;
  var tmp_1 = rest.length;
  var tmp_2 = new Int8Array(tmp_1);
  while (tmp_0 < tmp_1) {
    var tmp_3 = tmp_0;
    tmp_2[tmp_3] = toByte(rest[tmp_3]);
    tmp_0 = tmp_0 + 1 | 0;
  }
  return tmp_2;
}
function Level(name, ordinal, sign) {
  Enum.call(this, name, ordinal);
  this.af_1 = sign;
}
function set($this, x, y, on) {
  $this.ef_1[y][x] = on;
  $this.ff_1[y][x] = true;
}
function drawFixed($this) {
  var inductionVariable = 0;
  var last = $this.df_1;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      set($this, 6, i, (i % 2 | 0) === 0);
      set($this, i, 6, (i % 2 | 0) === 0);
    }
     while (inductionVariable < last);
  var _iterator__ex2g4s = listOf_0([to(3, 3), to($this.df_1 - 4 | 0, 3), to(3, $this.df_1 - 4 | 0)]).g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var cx = _destruct__k2r9zo.b9();
    var cy = _destruct__k2r9zo.c9();
    var inductionVariable_0 = -4;
    if (inductionVariable_0 <= 4)
      do {
        var dy = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var inductionVariable_1 = -4;
        if (inductionVariable_1 <= 4)
          do {
            var dx = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var tmp0 = abs_0(dx);
            // Inline function 'kotlin.comparisons.maxOf' call
            var b = abs_0(dy);
            var far = Math.max(tmp0, b);
            var tmp;
            var containsUpper = $this.df_1;
            var containsArg = cx + dx | 0;
            if (0 <= containsArg ? containsArg < containsUpper : false) {
              var containsUpper_0 = $this.df_1;
              var containsArg_0 = cy + dy | 0;
              tmp = 0 <= containsArg_0 ? containsArg_0 < containsUpper_0 : false;
            } else {
              tmp = false;
            }
            if (tmp) {
              set($this, cx + dx | 0, cy + dy | 0, !(far === 2) && !(far === 4));
            }
          }
           while (inductionVariable_1 <= 4);
      }
       while (inductionVariable_0 <= 4);
  }
  var centers = alignment($this);
  var iterator = centers.g();
  var index = 0;
  while (iterator.h()) {
    var i_0 = index;
    index = index + 1 | 0;
    var cx_0 = iterator.i();
    var iterator_0 = centers.g();
    var index_0 = 0;
    $l$loop: while (iterator_0.h()) {
      var j = index_0;
      index_0 = index_0 + 1 | 0;
      var cy_0 = iterator_0.i();
      var last_0 = get_lastIndex_2(centers);
      if (i_0 === 0 && j === 0 || (i_0 === 0 && j === last_0) || (i_0 === last_0 && j === 0))
        continue $l$loop;
      var inductionVariable_2 = -2;
      if (inductionVariable_2 <= 2)
        do {
          var dy_0 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          var inductionVariable_3 = -2;
          if (inductionVariable_3 <= 2)
            do {
              var dx_0 = inductionVariable_3;
              inductionVariable_3 = inductionVariable_3 + 1 | 0;
              var tmp_0 = cx_0 + dx_0 | 0;
              var tmp_1 = cy_0 + dy_0 | 0;
              var tmp0_0 = abs_0(dx_0);
              // Inline function 'kotlin.comparisons.maxOf' call
              var b_0 = abs_0(dy_0);
              var tmp$ret$1 = Math.max(tmp0_0, b_0);
              set($this, tmp_0, tmp_1, !(tmp$ret$1 === 1));
            }
             while (inductionVariable_3 <= 2);
        }
         while (inductionVariable_2 <= 2);
    }
  }
  drawFormat($this, 0);
  if ($this.bf_1 >= 7) {
    var rest = $this.bf_1;
    // Inline function 'kotlin.repeat' call
    var inductionVariable_4 = 0;
    if (inductionVariable_4 < 12)
      do {
        var index_1 = inductionVariable_4;
        inductionVariable_4 = inductionVariable_4 + 1 | 0;
        rest = rest << 1 ^ imul_0(rest >>> 11 | 0, 7973);
      }
       while (inductionVariable_4 < 12);
    var bits = $this.bf_1 << 12 | rest;
    var inductionVariable_5 = 0;
    if (inductionVariable_5 < 18)
      do {
        var i_1 = inductionVariable_5;
        inductionVariable_5 = inductionVariable_5 + 1 | 0;
        var on = !(((bits >>> i_1 | 0) & 1) === 0);
        set($this, ($this.df_1 - 11 | 0) + (i_1 % 3 | 0) | 0, i_1 / 3 | 0, on);
        set($this, i_1 / 3 | 0, ($this.df_1 - 11 | 0) + (i_1 % 3 | 0) | 0, on);
      }
       while (inductionVariable_5 < 18);
  }
}
function alignment($this) {
  if ($this.bf_1 === 1)
    return emptyList();
  var count = ($this.bf_1 / 7 | 0) + 2 | 0;
  var step = $this.bf_1 === 32 ? 26 : imul_0(((imul_0($this.bf_1, 4) + imul_0(count, 2) | 0) + 1 | 0) / (imul_0(count, 2) - 2 | 0) | 0, 2);
  var tmp = listOf(6);
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var size = count - 1 | 0;
  var list = ArrayList_init_$Create$_0(size);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < size)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$4 = ($this.df_1 - 7 | 0) - imul_0(index, step) | 0;
      list.f(tmp$ret$4);
    }
     while (inductionVariable < size);
  return plus(tmp, reversed(list));
}
function drawFormat($this, mask) {
  var data = $this.cf_1.af_1 << 3 | mask;
  var rest = data;
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 10)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      rest = rest << 1 ^ imul_0(rest >>> 9 | 0, 1335);
    }
     while (inductionVariable < 10);
  var bits = (data << 10 | rest) ^ 21522;
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 5)
    do {
      var i = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      set($this, 8, i, drawFormat$bit(bits, i));
    }
     while (inductionVariable_0 <= 5);
  set($this, 8, 7, drawFormat$bit(bits, 6));
  set($this, 8, 8, drawFormat$bit(bits, 7));
  set($this, 7, 8, drawFormat$bit(bits, 8));
  var inductionVariable_1 = 9;
  if (inductionVariable_1 <= 14)
    do {
      var i_0 = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      set($this, 14 - i_0 | 0, 8, drawFormat$bit(bits, i_0));
    }
     while (inductionVariable_1 <= 14);
  var inductionVariable_2 = 0;
  if (inductionVariable_2 <= 7)
    do {
      var i_1 = inductionVariable_2;
      inductionVariable_2 = inductionVariable_2 + 1 | 0;
      set($this, ($this.df_1 - 1 | 0) - i_1 | 0, 8, drawFormat$bit(bits, i_1));
    }
     while (inductionVariable_2 <= 7);
  var inductionVariable_3 = 8;
  if (inductionVariable_3 <= 14)
    do {
      var i_2 = inductionVariable_3;
      inductionVariable_3 = inductionVariable_3 + 1 | 0;
      set($this, 8, ($this.df_1 - 15 | 0) + i_2 | 0, drawFormat$bit(bits, i_2));
    }
     while (inductionVariable_3 <= 14);
  set($this, 8, $this.df_1 - 8 | 0, true);
}
function drawData($this, bytes) {
  var i = 0;
  var right = $this.df_1 - 1 | 0;
  while (right >= 1) {
    if (right === 6)
      right = 5;
    var inductionVariable = 0;
    var last = $this.df_1;
    if (inductionVariable < last)
      do {
        var step = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 1)
          $l$loop: do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var x = right - j | 0;
            var y = ((right + 1 | 0) & 2) === 0 ? ($this.df_1 - 1 | 0) - step | 0 : step;
            if ($this.ff_1[y][x] || i >= imul_0(bytes.length, 8))
              continue $l$loop;
            $this.ef_1[y][x] = !(((bytes[i / 8 | 0] >>> (7 - (i % 8 | 0) | 0) | 0) & 1) === 0);
            i = i + 1 | 0;
          }
           while (inductionVariable_0 <= 1);
      }
       while (inductionVariable < last);
    right = right - 2 | 0;
  }
}
function mask($this, mask) {
  var inductionVariable = 0;
  var last = $this.df_1;
  if (inductionVariable < last)
    do {
      var y = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var inductionVariable_0 = 0;
      var last_0 = $this.df_1;
      if (inductionVariable_0 < last_0)
        do {
          var x = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var flip = (mask === 0 ? (x + y | 0) % 2 | 0 : mask === 1 ? y % 2 | 0 : mask === 2 ? x % 3 | 0 : mask === 3 ? (x + y | 0) % 3 | 0 : mask === 4 ? ((x / 3 | 0) + (y / 2 | 0) | 0) % 2 | 0 : mask === 5 ? (imul_0(x, y) % 2 | 0) + (imul_0(x, y) % 3 | 0) | 0 : mask === 6 ? ((imul_0(x, y) % 2 | 0) + (imul_0(x, y) % 3 | 0) | 0) % 2 | 0 : (((x + y | 0) % 2 | 0) + (imul_0(x, y) % 3 | 0) | 0) % 2 | 0) === 0;
          if (flip && !$this.ff_1[y][x]) {
            $this.ef_1[y][x] = !$this.ef_1[y][x];
          }
        }
         while (inductionVariable_0 < last_0);
    }
     while (inductionVariable < last);
}
function penalty($this) {
  var sum = 0;
  var inductionVariable = 0;
  if (inductionVariable <= 1)
    do {
      var turn = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var inductionVariable_0 = 0;
      var last = $this.df_1;
      if (inductionVariable_0 < last)
        do {
          var a = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var run = 0;
          var inductionVariable_1 = 0;
          var last_0 = $this.df_1;
          if (inductionVariable_1 < last_0)
            do {
              var b = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              run = b > 0 && penalty$cell(turn, $this, a, b) === penalty$cell(turn, $this, a, b - 1 | 0) ? run + 1 | 0 : 1;
              if (run === 5)
                sum = sum + 3 | 0;
              else if (run > 5) {
                sum = sum + 1 | 0;
              }
            }
             while (inductionVariable_1 < last_0);
          var inductionVariable_2 = 0;
          var last_1 = $this.df_1 - 7 | 0;
          if (inductionVariable_2 <= last_1)
            $l$loop: do {
              var b_0 = inductionVariable_2;
              inductionVariable_2 = inductionVariable_2 + 1 | 0;
              var tmp0 = get_indices_0(Companion_getInstance_12().ue_1);
              var tmp$ret$0;
              $l$block_0: {
                // Inline function 'kotlin.collections.all' call
                var tmp;
                if (isInterface(tmp0, Collection)) {
                  tmp = tmp0.j();
                } else {
                  tmp = false;
                }
                if (tmp) {
                  tmp$ret$0 = true;
                  break $l$block_0;
                }
                var inductionVariable_3 = tmp0.ra_1;
                var last_2 = tmp0.sa_1;
                if (inductionVariable_3 <= last_2)
                  do {
                    var element = inductionVariable_3;
                    inductionVariable_3 = inductionVariable_3 + 1 | 0;
                    var it = element;
                    if (!(penalty$cell(turn, $this, a, b_0 + it | 0) === Companion_getInstance_12().ue_1[it])) {
                      tmp$ret$0 = false;
                      break $l$block_0;
                    }
                  }
                   while (!(element === last_2));
                tmp$ret$0 = true;
              }
              if (!tmp$ret$0)
                continue $l$loop;
              if (penalty$light($this, turn, a, b_0 - 4 | 0) || penalty$light($this, turn, a, b_0 + 7 | 0))
                sum = sum + 40 | 0;
            }
             while (!(b_0 === last_1));
        }
         while (inductionVariable_0 < last);
    }
     while (inductionVariable <= 1);
  var inductionVariable_4 = 0;
  var last_3 = $this.df_1 - 1 | 0;
  if (inductionVariable_4 < last_3)
    do {
      var y = inductionVariable_4;
      inductionVariable_4 = inductionVariable_4 + 1 | 0;
      var inductionVariable_5 = 0;
      var last_4 = $this.df_1 - 1 | 0;
      if (inductionVariable_5 < last_4)
        do {
          var x = inductionVariable_5;
          inductionVariable_5 = inductionVariable_5 + 1 | 0;
          if ($this.ef_1[y][x] === $this.ef_1[y][x + 1 | 0] && $this.ef_1[y][x] === $this.ef_1[y + 1 | 0][x] && $this.ef_1[y][x] === $this.ef_1[y + 1 | 0][x + 1 | 0])
            sum = sum + 3 | 0;
        }
         while (inductionVariable_5 < last_4);
    }
     while (inductionVariable_4 < last_3);
  // Inline function 'kotlin.collections.sumOf' call
  var sum_0 = 0;
  var indexedObject = $this.ef_1;
  var inductionVariable_6 = 0;
  var last_5 = indexedObject.length;
  while (inductionVariable_6 < last_5) {
    var element_0 = indexedObject[inductionVariable_6];
    inductionVariable_6 = inductionVariable_6 + 1 | 0;
    var tmp_0 = sum_0;
    // Inline function 'kotlin.collections.count' call
    var count = 0;
    var inductionVariable_7 = 0;
    var last_6 = element_0.length;
    while (inductionVariable_7 < last_6) {
      var element_1 = element_0[inductionVariable_7];
      inductionVariable_7 = inductionVariable_7 + 1 | 0;
      if (element_1) {
        count = count + 1 | 0;
      }
    }
    sum_0 = tmp_0 + count | 0;
  }
  var tmp$ret$2 = sum_0;
  var share = imul_0(tmp$ret$2, 20) - imul_0(imul_0($this.df_1, $this.df_1), 10) | 0;
  return sum + imul_0(abs_0(share) / imul_0($this.df_1, $this.df_1) | 0, 10) | 0;
}
function withCorrection($this, data) {
  var blocks = getValue(Companion_getInstance_12().we_1, $this.cf_1)[$this.bf_1];
  var check = getValue(Companion_getInstance_12().ve_1, $this.cf_1)[$this.bf_1];
  var total = room(Companion_getInstance_12(), $this.bf_1) / 8 | 0;
  var short = (total / blocks | 0) - check | 0;
  var long = total % blocks | 0;
  var divisor_0 = divisor(Companion_getInstance_12(), check);
  var at = 0;
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$_0(blocks);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < blocks)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var length = short + (index >= (blocks - long | 0) ? 1 : 0) | 0;
      // Inline function 'kotlin.also' call
      var this_0 = copyOfRange(data, at, at + length | 0);
      at = at + length | 0;
      list.f(this_0);
    }
     while (inductionVariable < blocks);
  var parts = list;
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(parts, 10));
  var _iterator__ex2g4s = parts.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$9 = remainder(Companion_getInstance_12(), item, divisor_0);
    destination.f(tmp$ret$9);
  }
  var checks = destination;
  // Inline function 'kotlin.collections.mutableListOf' call
  var out = ArrayList_init_$Create$();
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= short)
    do {
      var i = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var _iterator__ex2g4s_0 = parts.g();
      while (_iterator__ex2g4s_0.h()) {
        var p = _iterator__ex2g4s_0.i();
        if (i < p.length) {
          // Inline function 'kotlin.collections.plusAssign' call
          var element = p[i];
          out.f(element);
        }
      }
    }
     while (!(i === short));
  var inductionVariable_1 = 0;
  if (inductionVariable_1 < check)
    do {
      var i_0 = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      var _iterator__ex2g4s_1 = checks.g();
      while (_iterator__ex2g4s_1.h()) {
        var c = _iterator__ex2g4s_1.i();
        // Inline function 'kotlin.collections.plusAssign' call
        var element_0 = c[i_0];
        out.f(element_0);
      }
    }
     while (inductionVariable_1 < check);
  return toByteArray(out);
}
function Companion_12() {
  Companion_instance_12 = this;
  this.te_1 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:';
  var tmp = this;
  // Inline function 'kotlin.booleanArrayOf' call
  tmp.ue_1 = booleanArrayOf([true, false, true, true, true, false, true]);
  var tmp_0 = this;
  var tmp_1 = Level_LOW_getInstance();
  // Inline function 'kotlin.intArrayOf' call
  var tmp$ret$1 = new Int32Array([0, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]);
  var tmp_2 = to(tmp_1, tmp$ret$1);
  var tmp_3 = Level_MEDIUM_getInstance();
  // Inline function 'kotlin.intArrayOf' call
  var tmp$ret$2 = new Int32Array([0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28]);
  tmp_0.ve_1 = mapOf_0([tmp_2, to(tmp_3, tmp$ret$2)]);
  var tmp_4 = this;
  var tmp_5 = Level_LOW_getInstance();
  // Inline function 'kotlin.intArrayOf' call
  var tmp$ret$3 = new Int32Array([0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25]);
  var tmp_6 = to(tmp_5, tmp$ret$3);
  var tmp_7 = Level_MEDIUM_getInstance();
  // Inline function 'kotlin.intArrayOf' call
  var tmp$ret$4 = new Int32Array([0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49]);
  tmp_4.we_1 = mapOf_0([tmp_6, to(tmp_7, tmp$ret$4)]);
  this.xe_1 = 16;
}
protoOf(Companion_12).gf = function (text, level) {
  var inductionVariable = 1;
  if (inductionVariable <= 40)
    $l$loop: do {
      var version = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var bits = pack_0(this, text, version);
      var most = capacity(this, version, level);
      if (bits.l() > most)
        continue $l$loop;
      // Inline function 'kotlin.math.min' call
      var b = most - bits.l() | 0;
      var tmp$ret$0 = Math.min(4, b);
      bits.ac(0, tmp$ret$0);
      bits.ac(0, (8 - (bits.l() % 8 | 0) | 0) % 8 | 0);
      var pad = 236;
      while (bits.l() < most) {
        bits.ac(pad, 8);
        pad = pad ^ 236 ^ 17;
      }
      return new QrCode(version, level, bits.bc());
    }
     while (inductionVariable <= 40);
  return null;
};
protoOf(Companion_12).hf = function (text, level, $super) {
  level = level === VOID ? Level_MEDIUM_getInstance() : level;
  return $super === VOID ? this.gf(text, level) : $super.gf.call(this, text, level);
};
var Companion_instance_12;
function Companion_getInstance_12() {
  if (Companion_instance_12 == null)
    new Companion_12();
  return Companion_instance_12;
}
function drawFormat$bit(bits, i) {
  return !(((bits >>> i | 0) & 1) === 0);
}
function penalty$cell(turn, this$0, a, b) {
  return turn === 0 ? this$0.ef_1[a][b] : this$0.ef_1[b][a];
}
function penalty$light(this$0, turn, a, from) {
  var tmp0 = until(from, from + 4 | 0);
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.j();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var inductionVariable = tmp0.ra_1;
    var last = tmp0.sa_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        if (!(!(0 <= it ? it < this$0.df_1 : false) || !penalty$cell(turn, this$0, a, it))) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
       while (!(element === last));
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
}
function Level_LOW_getInstance() {
  static_init_13();
  return Level_LOW_instance;
}
function Level_MEDIUM_getInstance() {
  static_init_13();
  return Level_MEDIUM_instance;
}
function QrCode(version, level, data) {
  Companion_getInstance_12();
  this.bf_1 = version;
  this.cf_1 = level;
  this.df_1 = imul_0(this.bf_1, 4) + 17 | 0;
  var tmp = this;
  var tmp_0 = 0;
  var tmp_1 = this.df_1;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_2 = Array(tmp_1);
  while (tmp_0 < tmp_1) {
    tmp_2[tmp_0] = booleanArray(this.df_1);
    tmp_0 = tmp_0 + 1 | 0;
  }
  tmp.ef_1 = tmp_2;
  var tmp_3 = this;
  var tmp_4 = 0;
  var tmp_5 = this.df_1;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_6 = Array(tmp_5);
  while (tmp_4 < tmp_5) {
    tmp_6[tmp_4] = booleanArray(this.df_1);
    tmp_4 = tmp_4 + 1 | 0;
  }
  tmp_3.ff_1 = tmp_6;
  drawFixed(this);
  drawData(this, withCorrection(this, data));
  var tmp0 = numberRangeToNumber(0, 7);
  var tmp$ret$4;
  $l$block: {
    // Inline function 'kotlin.collections.minBy' call
    var iterator = tmp0.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var minElem = iterator.i();
    if (!iterator.h()) {
      tmp$ret$4 = minElem;
      break $l$block;
    }
    var it = minElem;
    mask(this, it);
    drawFormat(this, it);
    // Inline function 'kotlin.also' call
    var this_0 = penalty(this);
    mask(this, it);
    var minValue = this_0;
    do {
      var e = iterator.i();
      mask(this, e);
      drawFormat(this, e);
      // Inline function 'kotlin.also' call
      var this_1 = penalty(this);
      mask(this, e);
      var v = this_1;
      if (compareTo(minValue, v) > 0) {
        minElem = e;
        minValue = v;
      }
    }
     while (iterator.h());
    tmp$ret$4 = minElem;
  }
  var best = tmp$ret$4;
  mask(this, best);
  drawFormat(this, best);
}
protoOf(QrCode).if = function (x, y) {
  return this.ef_1[y][x];
};
function Rng(seed) {
  this.gd_1 = imul_0(seed, -1640531535) ^ 1597334677;
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 4)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      this.i();
    }
     while (inductionVariable < 4);
}
protoOf(Rng).i = function () {
  this.gd_1 = this.gd_1 ^ this.gd_1 << 13;
  if (this.gd_1 === 0)
    this.gd_1 = 1;
  this.gd_1 = this.gd_1 ^ (this.gd_1 >>> 17 | 0);
  this.gd_1 = this.gd_1 ^ this.gd_1 << 5;
  return this.gd_1;
};
protoOf(Rng).ae = function () {
  return (this.i() >>> 1 | 0) / 2.147483648E9;
};
protoOf(Rng).hd = function (n) {
  return (this.i() >>> 1 | 0) % n | 0;
};
protoOf(Rng).zd = function (from, to) {
  return from + (to - from) * this.ae();
};
protoOf(Rng).id = function (from) {
  return from.k(this.hd(from.l()));
};
function Print(number, group, shot) {
  this.jf_1 = number;
  this.kf_1 = group;
  this.lf_1 = shot;
  this.mf_1 = plus(flaws(this.kf_1, this.lf_1), this.lf_1.wf() ? listOf(Flaw_BOMB_getInstance()) : emptyList());
  var tmp = this;
  var tmp0 = this.mf_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.count' call
    var tmp_0;
    if (isInterface(tmp0, Collection)) {
      tmp_0 = tmp0.j();
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp$ret$0 = 0;
      break $l$block;
    }
    var count = 0;
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element == null) {
        count = count + 1 | 0;
        checkCountOverflow(count);
      }
    }
    tmp$ret$0 = count;
  }
  tmp.nf_1 = tmp$ret$0;
  this.of_1 = this.nf_1 === this.mf_1.l();
  var tmp_1 = this;
  // Inline function 'kotlin.collections.filter' call
  var tmp0_0 = get_indices_1(this.mf_1);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var inductionVariable = tmp0_0.ra_1;
  var last = tmp0_0.sa_1;
  if (inductionVariable <= last)
    do {
      var element_0 = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var it = element_0;
      if (!(this.mf_1.k(it) == null)) {
        destination.f(element_0);
      }
    }
     while (!(element_0 === last));
  var tmp$ret$5;
  $l$block_1: {
    // Inline function 'kotlin.collections.minByOrNull' call
    var iterator = destination.g();
    if (!iterator.h()) {
      tmp$ret$5 = null;
      break $l$block_1;
    }
    var minElem = iterator.i();
    if (!iterator.h()) {
      tmp$ret$5 = minElem;
      break $l$block_1;
    }
    var it_0 = minElem;
    var minValue = ensureNotNull(this.mf_1.k(it_0)).ag();
    do {
      var e = iterator.i();
      var v = ensureNotNull(this.mf_1.k(e)).ag();
      if (compareTo(minValue, v) > 0) {
        minElem = e;
        minValue = v;
      }
    }
     while (iterator.h());
    tmp$ret$5 = minElem;
  }
  tmp_1.pf_1 = tmp$ret$5;
}
protoOf(Print).bg = function () {
  return this.kf_1.lc_1.l();
};
protoOf(Print).cg = function () {
  return !this.of_1 ? this.nf_1 : this.dg() + (get_giant(this.kf_1) ? 10 : imul_0(this.nf_1, 2)) | 0;
};
protoOf(Print).dg = function () {
  return !this.of_1 || this.jf_1 === 0 ? 0 : coerceAtLeast(((24 + this.kf_1.mc_1 | 0) - this.lf_1.qf_1 | 0) / 60 | 0, 0);
};
protoOf(Print).eg = function () {
  return this.of_1 && equals(this.kf_1.oc_1, Twist_GHOST_getInstance());
};
protoOf(Print).fg = function () {
  return this.of_1 && this.jf_1 === 23;
};
protoOf(Print).gg = function (guest) {
  return guest === this.bg() ? bombFace(this.lf_1) : face(this.kf_1, guest, this.lf_1);
};
function whole($this, text) {
  var tmp0_elvis_lhs = Text41_instance.jg(text);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return null;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var all = tmp;
  if (all.length < 8)
    return null;
  var bytes = copyOf_1(all, all.length - 2 | 0);
  // Inline function 'kotlin.collections.plus' call
  var elements = checksum($this, bytes);
  var tmp$ret$0 = primitiveArrayConcat([bytes, elements]);
  if (!contentEquals(tmp$ret$0, all))
    return null;
  var tmp_0;
  try {
    tmp_0 = read($this, new BitReader(bytes));
  } catch ($p) {
    var tmp_1;
    if ($p instanceof IllegalArgumentException) {
      var _unused_var__etf5q3 = $p;
      tmp_1 = null;
    } else {
      throw $p;
    }
    tmp_0 = tmp_1;
  }
  return tmp_0;
}
function read($this, bits) {
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.require' call
  if (!(bits.ec(4) === 2)) {
    var message = 'Failed requirement.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var seed = bits.ec(20);
  var me = bits.ec(24);
  var score = bits.ec(11);
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var size = bits.ec(3);
  var list = ArrayList_init_$Create$_0(size);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < size)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$7 = bits.ec(24);
      list.f(tmp$ret$7);
    }
     while (inductionVariable < size);
  var visitors = list;
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var size_0 = bits.ec(3);
  var list_0 = ArrayList_init_$Create$_0(size_0);
  // Inline function 'kotlin.repeat' call
  var inductionVariable_0 = 0;
  if (inductionVariable_0 < size_0)
    do {
      var index_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var tmp$ret$12 = read$one(bits);
      list_0.f(tmp$ret$12);
    }
     while (inductionVariable_0 < size_0);
  var kept = list_0;
  var blooper = bits.ec(1) === 1 ? read$one(bits) : null;
  // Inline function 'kotlin.let' call
  var it = bits.ec(3);
  var team = it === 0 ? null : get_entries_3().k(it - 1 | 0);
  var tmp = 0;
  var tmp_0 = bits.ec(5);
  var tmp_1 = new Int8Array(tmp_0);
  while (tmp < tmp_0) {
    tmp_1[tmp] = toByte(bits.ec(8));
    tmp = tmp + 1 | 0;
  }
  var event = decodeToString(tmp_1);
  return new Round(seed, visitors, score, kept, blooper, me, event, team);
}
function checksum($this, bytes) {
  var crc = 65535;
  var inductionVariable = 0;
  var last = bytes.length;
  while (inductionVariable < last) {
    var b = bytes[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    crc = crc ^ (b & 255) << 8;
    // Inline function 'kotlin.repeat' call
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 8)
      do {
        var index = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        crc = !((crc & 32768) === 0) ? crc << 1 ^ 4129 : crc << 1;
      }
       while (inductionVariable_0 < 8);
    crc = crc & 65535;
  }
  // Inline function 'kotlin.byteArrayOf' call
  return new Int8Array([toByte(crc >> 8), toByte(crc)]);
}
function sam$kotlin_Comparator$0_1(function_0) {
  this.kg_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_1).c8 = function (a, b) {
  return this.kg_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
  return this.c8(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).e2 = function () {
  return this.kg_1;
};
protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.e2(), other.e2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_1).hashCode = function () {
  return hashCode_0(this.e2());
};
function Round$Companion$short$lambda(it) {
  return dropLast_0(it, 1);
}
function Round$Companion$BEST$lambda(it) {
  return !it.eg();
}
function Round$Companion$BEST$lambda_0(it) {
  return it.kf_1.qc_1 == null;
}
function Round$Companion$BEST$lambda_1(it) {
  return -it.cg() | 0;
}
function Round$Companion$of$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = a.jf_1;
  var tmp$ret$2 = b.jf_1;
  return compareValues(tmp, tmp$ret$2);
}
function read$one($bits) {
  var n = $bits.ec(8);
  var at = $bits.ec(14);
  // Inline function 'kotlin.collections.mutableSetOf' call
  var cross = LinkedHashSet_init_$Create$();
  // Inline function 'kotlin.collections.mutableSetOf' call
  var birds = LinkedHashSet_init_$Create$();
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var size = $bits.ec(3);
  var list = ArrayList_init_$Create$_0(size);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < size)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.also' call
      var this_0 = $bits.ec(9);
      if ($bits.ec(1) === 1) {
        // Inline function 'kotlin.collections.plusAssign' call
        cross.f(index);
      }
      if ($bits.ec(1) === 1) {
        // Inline function 'kotlin.collections.plusAssign' call
        birds.f(index);
      }
      list.f(this_0);
    }
     while (inductionVariable < size);
  var pokes = list;
  var tmp = $bits.ec(7);
  // Inline function 'kotlin.also' call
  var this_1 = $bits.ec(3);
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.require' call
  if (!(this_1 < 5)) {
    var message = 'Failed requirement.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return to(n, new Shot(at, pokes, cross, tmp, birds, this_1));
}
function print($this, what) {
  // Inline function 'kotlin.let' call
  var n = what.b9();
  var shot = what.c9();
  return new Print(n, cast($this.lg_1, n, $this.mg_1, $this.sg_1), shot);
}
function put($this, out, what) {
  // Inline function 'kotlin.let' call
  var n = what.b9();
  var shot = what.c9();
  out.ac(n, 8);
  out.ac(shot.qf_1, 14);
  out.ac(shot.rf_1.l(), 3);
  var iterator = shot.rf_1.g();
  var index = 0;
  while (iterator.h()) {
    var g = index;
    index = index + 1 | 0;
    var p = iterator.i();
    out.ac(p, 9);
    out.ac(shot.sf_1.r(g) ? 1 : 0, 1);
    out.ac(shot.uf_1.r(g) ? 1 : 0, 1);
  }
  out.ac(shot.tf_1, 7);
  out.ac(shot.vf_1, 3);
  return Unit_instance;
}
function Companion_13() {
  Companion_instance_13 = this;
  this.vg_1 = 2;
  this.wg_1 = 5;
  this.xg_1 = _Char___init__impl__6a9atx(90);
  this.yg_1 = 8;
  this.zg_1 = 11;
  this.ah_1 = 14;
  this.bh_1 = 9;
  this.ch_1 = 7;
  this.dh_1 = 6;
  var tmp = this;
  var tmp_0 = Round$Companion$BEST$lambda;
  var tmp_1 = Round$Companion$BEST$lambda_0;
  tmp.eh_1 = compareBy([tmp_0, tmp_1, Round$Companion$BEST$lambda_1]);
}
protoOf(Companion_13).fh = function (name) {
  // Inline function 'kotlin.text.trim' call
  var tmp = toString_1(trim(isCharSequence(name) ? name : THROW_CCE()));
  var tmp0 = generateSequence_0(tmp, Round$Companion$short$lambda);
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.sequences.first' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (encodeToByteArray(element).length < 32) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    throw NoSuchElementException_init_$Create$_0('Sequence contains no element matching the predicate.');
  }
  return tmp$ret$1;
};
protoOf(Companion_13).gh = function (seed, visitors, prints, me, event, team) {
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = prints.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (element.of_1) {
      destination.f(element);
    }
  }
  var good = destination;
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_0 = prints.g();
  while (_iterator__ex2g4s_0.h()) {
    var element_0 = _iterator__ex2g4s_0.i();
    if (!(element_0.pf_1 == null)) {
      destination_0.f(element_0);
    }
  }
  var tmp$ret$6;
  $l$block_0: {
    // Inline function 'kotlin.collections.minByOrNull' call
    var iterator = destination_0.g();
    if (!iterator.h()) {
      tmp$ret$6 = null;
      break $l$block_0;
    }
    var minElem = iterator.i();
    if (!iterator.h()) {
      tmp$ret$6 = minElem;
      break $l$block_0;
    }
    var it = minElem;
    var minValue = ensureNotNull(it.mf_1.k(ensureNotNull(it.pf_1))).ag();
    do {
      var e = iterator.i();
      var v = ensureNotNull(e.mf_1.k(ensureNotNull(e.pf_1))).ag();
      if (compareTo(minValue, v) > 0) {
        minElem = e;
        minValue = v;
      }
    }
     while (iterator.h());
    tmp$ret$6 = minElem;
  }
  var worst = tmp$ret$6;
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_1 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_1 = good.g();
  while (_iterator__ex2g4s_1.h()) {
    var element_1 = _iterator__ex2g4s_1.i();
    if (element_1.fg()) {
      destination_1.f(element_1);
    }
  }
  var last = destination_1;
  var best = plus(take(sortedWith(minus_0(good, toSet_0(last)), this.eh_1), last.j() || worst == null ? 6 : 5), last);
  var tmp = total(prints);
  // Inline function 'kotlin.collections.sortedBy' call
  // Inline function 'kotlin.comparisons.compareBy' call
  var tmp_0 = Round$Companion$of$lambda;
  var tmp$ret$13 = new sam$kotlin_Comparator$0_1(tmp_0);
  // Inline function 'kotlin.collections.map' call
  var this_0 = sortedWith(best, tmp$ret$13);
  // Inline function 'kotlin.collections.mapTo' call
  var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s_2 = this_0.g();
  while (_iterator__ex2g4s_2.h()) {
    var item = _iterator__ex2g4s_2.i();
    var tmp$ret$16 = to(item.jf_1, item.lf_1);
    destination_2.f(tmp$ret$16);
  }
  var tmp_1 = destination_2;
  var tmp_2;
  if (worst == null) {
    tmp_2 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_2 = to(worst.jf_1, worst.lf_1);
  }
  return new Round(seed, visitors, tmp, tmp_1, tmp_2, me, this.fh(event), team);
};
protoOf(Companion_13).jg = function (text) {
  var tmp0_elvis_lhs = whole(this, text);
  return tmp0_elvis_lhs == null ? endsWith(text, _Char___init__impl__6a9atx(90)) ? whole(this, dropLast_0(text, 1)) : null : tmp0_elvis_lhs;
};
var Companion_instance_13;
function Companion_getInstance_13() {
  if (Companion_instance_13 == null)
    new Companion_13();
  return Companion_instance_13;
}
function sam$kotlin_Comparator$0_2(function_0) {
  this.hh_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_2).c8 = function (a, b) {
  return this.hh_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_2).compare = function (a, b) {
  return this.c8(a, b);
};
protoOf(sam$kotlin_Comparator$0_2).e2 = function () {
  return this.hh_1;
};
protoOf(sam$kotlin_Comparator$0_2).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.e2(), other.e2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_2).hashCode = function () {
  return hashCode_0(this.e2());
};
function Round$prints$delegate$lambda(this$0) {
  return function () {
    // Inline function 'kotlin.collections.map' call
    var this_0 = this$0.og_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var this_1 = this$0;
      var tmp$ret$2 = print(this_1, item);
      destination.f(tmp$ret$2);
    }
    return destination;
  };
}
function Round$_get_prints_$ref_sgsy46() {
  return constructCallableReference(function (p0) {
    return p0.ih();
  }, 1, 0, 0);
}
function Round$worst$delegate$lambda(this$0) {
  return function () {
    var tmp0_safe_receiver = this$0.pg_1;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var this_0 = this$0;
      tmp = print(this_0, tmp0_safe_receiver);
    }
    return tmp;
  };
}
function Round$_get_worst_$ref_z2t6s1() {
  return constructCallableReference(function (p0) {
    return p0.jh();
  }, 1, 0, 1);
}
function Round$_get_others_$lambda_weh8pf(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = a.jf_1;
  var tmp$ret$2 = b.jf_1;
  return compareValues(tmp, tmp$ret$2);
}
function Round(seed, visitors, score, kept, blooper, me, event, team) {
  Companion_getInstance_13();
  event = event === VOID ? '' : event;
  team = team === VOID ? null : team;
  this.lg_1 = seed;
  this.mg_1 = visitors;
  this.ng_1 = score;
  this.og_1 = kept;
  this.pg_1 = blooper;
  this.qg_1 = me;
  this.rg_1 = event;
  this.sg_1 = team;
  var tmp = this;
  tmp.tg_1 = lazy(Round$prints$delegate$lambda(this));
  var tmp_0 = this;
  tmp_0.ug_1 = lazy(Round$worst$delegate$lambda(this));
}
protoOf(Round).ih = function () {
  var tmp0 = this.tg_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('prints', 1, tmp, Round$_get_prints_$ref_sgsy46(), null);
  return tmp0.p1();
};
protoOf(Round).jh = function () {
  var tmp0 = this.ug_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('worst', 1, tmp, Round$_get_worst_$ref_z2t6s1(), null);
  return tmp0.p1();
};
protoOf(Round).kh = function () {
  var tmp0 = this.ih();
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.lastOrNull' call
    var iterator = tmp0.q(tmp0.l());
    while (iterator.g3()) {
      var element = iterator.i3();
      if (element.fg()) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  var tmp0_elvis_lhs = tmp$ret$0;
  var tmp1_elvis_lhs = tmp0_elvis_lhs == null ? this.jh() : tmp0_elvis_lhs;
  return tmp1_elvis_lhs == null ? lastOrNull(this.ih()) : tmp1_elvis_lhs;
};
protoOf(Round).lh = function () {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = plus(this.ih(), listOfNotNull_0(this.jh()));
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (!(element === this.kh())) {
      destination.f(element);
    }
  }
  // Inline function 'kotlin.collections.sortedBy' call
  // Inline function 'kotlin.comparisons.compareBy' call
  var tmp = Round$_get_others_$lambda_weh8pf;
  var tmp$ret$4 = new sam$kotlin_Comparator$0_2(tmp);
  return sortedWith(destination, tmp$ret$4);
};
protoOf(Round).mh = function () {
  var out = new BitWriter();
  out.ac(2, 4);
  out.ac(this.lg_1, 20);
  out.ac(this.qg_1, 24);
  out.ac(this.ng_1, 11);
  out.ac(this.mg_1.l(), 3);
  var _iterator__ex2g4s = this.mg_1.g();
  while (_iterator__ex2g4s.h()) {
    var v = _iterator__ex2g4s.i();
    out.ac(v, 24);
  }
  out.ac(this.og_1.l(), 3);
  var _iterator__ex2g4s_0 = this.og_1.g();
  while (_iterator__ex2g4s_0.h()) {
    var one = _iterator__ex2g4s_0.i();
    put(this, out, one);
  }
  out.ac(this.pg_1 == null ? 0 : 1, 1);
  var tmp0_safe_receiver = this.pg_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    put(this, out, tmp0_safe_receiver);
  }
  out.ac(this.sg_1 == null ? 0 : this.sg_1.v1_1 + 1 | 0, 3);
  var name = encodeToByteArray(this.rg_1);
  out.ac(name.length, 5);
  var inductionVariable = 0;
  var last = name.length;
  while (inductionVariable < last) {
    var b = name[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    out.ac(b & 255, 8);
  }
  var bytes = out.bc();
  var tmp = Text41_instance;
  // Inline function 'kotlin.collections.plus' call
  var elements = checksum(Companion_getInstance_13(), bytes);
  var tmp$ret$2 = primitiveArrayConcat([bytes, elements]);
  var text = tmp.nh(tmp$ret$2);
  return isLetterOrDigit(last_1(text)) ? text : text + toString(_Char___init__impl__6a9atx(90));
};
function total(prints) {
  var row = 0;
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = prints.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = sum;
    row = element.of_1 ? row + 1 | 0 : 0;
    sum = tmp + (element.cg() + gift(row) | 0) | 0;
  }
  return sum;
}
function gift(row) {
  var tmp;
  if (row > 0 && (row % 3 | 0) === 0) {
    // Inline function 'kotlin.comparisons.minOf' call
    var a = imul_0(5, row) / 3 | 0;
    tmp = Math.min(a, 20);
  } else {
    tmp = 0;
  }
  return tmp;
}
function Wings(guest, near, side) {
  this.oh_1 = guest;
  this.ph_1 = near;
  this.qh_1 = side;
}
function sits($this, n) {
  return $this.vh_1 >= ($this.ci_1.k(n).ti_1 + 26 | 0) && $this.di_1[n] === -1073741824;
}
function sitting($this, guest) {
  var tmp0 = get_indices_1($this.ci_1);
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var inductionVariable = tmp0.ra_1;
    var last = tmp0.sa_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        if ($this.ci_1.k(it).si_1 === guest && $this.di_1[it] === -1073741824 && $this.vh_1 > ($this.ci_1.k(it).ti_1 + 13 | 0)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
       while (!(element === last));
    tmp$ret$0 = null;
  }
  return tmp$ret$0;
}
function start_0($this) {
  if ($this.wh_1 === 2147483647)
    $this.wh_1 = $this.vh_1 + $this.rh_1.mc_1 | 0;
}
function smack($this) {
  $this.qi_1 = false;
  if ($this.ui() > 1) {
    // Inline function 'kotlin.also' call
    var this_0 = Touch_CLING_getInstance();
    $this.li_1 = $this.li_1 + 1 | 0;
    return this_0;
  }
  $this.ki_1 = 0;
  bonk($this);
  return Touch_BONK_getInstance();
}
function shoo($this, n) {
  var tmp0 = $this.vh_1;
  // Inline function 'kotlin.comparisons.minOf' call
  var b = $this.vh_1 - (($this.ci_1.k(n).ti_1 + 26 | 0) - $this.vh_1 | 0) | 0;
  var tmp$ret$0 = Math.min(tmp0, b);
  $this.di_1[n] = tmp$ret$0;
}
function bonk($this) {
  $this.ni_1 = true;
  $this.gi_1 = ($this.vh_1 - 90 | 0) + 12 | 0;
  $this.ii_1 = $this.vh_1 + 12 | 0;
}
function poke($this, g) {
  start_0($this);
  var before = $this.bi_1[g];
  $this.bi_1[g] = $this.vh_1;
  if ($this.zh_1.r(g)) {
    if (($this.vh_1 - before | 0) < 16)
      return Touch_NUDGE_getInstance();
    var over = ($this.vh_1 - $this.yh_1[g] | 0) >= 1.5 * 60;
    // Inline function 'kotlin.collections.minusAssign' call
    $this.zh_1.s2(g);
    $this.yh_1[g] = $this.vh_1;
    if (!over)
      return Touch_POKE_getInstance();
    $this.yh_1[g] = -1073741824;
  }
  var tmp;
  var tmp0 = get_indices_1($this.rh_1.lc_1);
  var tmp$ret$1;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp_0;
    if (isInterface(tmp0, Collection)) {
      tmp_0 = tmp0.j();
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp$ret$1 = false;
      break $l$block_0;
    }
    var inductionVariable = tmp0.ra_1;
    var last = tmp0.sa_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        if (equals($this.rh_1.lc_1.k(it).ad_1.rc_1, Habit_SPY_getInstance()) && !($this.yh_1[it] === -1073741824)) {
          tmp$ret$1 = true;
          break $l$block_0;
        }
      }
       while (!(element === last));
    tmp$ret$1 = false;
  }
  if (tmp$ret$1) {
    tmp = !$this.zh_1.r(g);
  } else {
    tmp = false;
  }
  if (tmp)
    return Touch_NUDGE_getInstance();
  var way_0 = way($this, g);
  if ($this.vi().uf_1.r(g) && flaw_0($this.rh_1.lc_1.k(g), face($this.rh_1, g, $this.vi())) == null)
    return Touch_NUDGE_getInstance();
  if (content($this.rh_1, g, $this.vi())) {
    var tmp0_safe_receiver = $this.wi(g);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return poke($this, tmp0_safe_receiver);
    }
    if ($this.sh_1)
      return Touch_NUDGE_getInstance();
    if ($this.rh_1.xi().equals(Call_JUMP_getInstance()) || (!(before === -1073741824) && ($this.vh_1 - before | 0) < 16) || (!($this.yh_1[g] === -1073741824) && ($this.vh_1 - $this.yh_1[g] | 0) < (way_0 + 14 | 0)) || ($this.vh_1 - $this.fi_1[g] | 0) < 30)
      return Touch_NUDGE_getInstance();
    if ($this.uh_1) {
      // Inline function 'kotlin.also' call
      var this_0 = Touch_WARN_getInstance();
      $this.uh_1 = false;
      return this_0;
    }
    // Inline function 'kotlin.collections.plusAssign' call
    $this.zh_1.f(g);
    $this.yh_1[g] = $this.vh_1;
    return Touch_CROSS_getInstance();
  }
  var _array__4zh2yp = $this.ai_1;
  _array__4zh2yp[g] = _array__4zh2yp[g] + 1 | 0;
  if (_array__4zh2yp[g] < $this.rh_1.lc_1.k(g).cd_1)
    return Touch_NUDGE_getInstance();
  if (!($this.yh_1[g] === -1073741824) && ($this.vh_1 - $this.yh_1[g] | 0) < way_0)
    return Touch_NUDGE_getInstance();
  var tmp1_safe_receiver = $this.wi(g);
  if (tmp1_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    $this.yh_1[tmp1_safe_receiver] = $this.vh_1;
  }
  $this.yh_1[g] = $this.vh_1;
  return Touch_POKE_getInstance();
}
function way($this, g) {
  // Inline function 'kotlin.let' call
  var it = $this.rh_1.lc_1.k(g).ad_1;
  var tmp;
  if (equals(it.rc_1, Habit_SPY_getInstance())) {
    tmp = 36;
  } else {
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = numberToInt((it.sc_1 + it.tc_1) * 60) + 6 | 0;
    tmp = Math.max(16, b);
  }
  return tmp;
}
function coming($this, now) {
  var tmp0 = get_indices($this.yh_1);
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.j();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var inductionVariable = tmp0.ra_1;
    var last = tmp0.sa_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        var tmp_0;
        var tmp_1;
        var containsLower = $this.vh_1 - way($this, it) | 0;
        var containsUpper = $this.wh_1;
        var containsArg = $this.yh_1[it];
        if (containsLower <= containsArg ? containsArg <= containsUpper : false) {
          tmp_1 = !$this.zh_1.r(it);
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp_0 = !(flaw($this.rh_1, it, now) == null);
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
       while (!(element === last));
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
}
function linger($this) {
  if (!($this.wh_1 === 2147483647)) {
    var tmp = $this;
    var tmp0 = $this.wh_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = $this.vh_1 + 75 | 0;
    tmp.wh_1 = Math.max(tmp0, b);
  }
}
function hold($this) {
  var inductionVariable = 0;
  var last = $this.yh_1.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var g = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!$this.zh_1.r(g) && !(flaw($this.rh_1, g, $this.vi()) == null)) {
        var _array__4zh2yp = $this.yh_1;
        _array__4zh2yp[g] = _array__4zh2yp[g] + 1 | 0;
      }
    }
     while (inductionVariable <= last);
  var inductionVariable_0 = 0;
  var last_0 = $this.ci_1.l() - 1 | 0;
  if (inductionVariable_0 <= last_0)
    do {
      var n = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      if ($this.di_1[n] === -1073741824 && $this.vh_1 >= $this.ci_1.k(n).ti_1) {
        shoo($this, n);
      }
    }
     while (inductionVariable_0 <= last_0);
}
function Companion_14() {
  this.yi_1 = -1073741824;
  this.zi_1 = 36;
  this.aj_1 = 12;
}
var Companion_instance_14;
function Companion_getInstance_14() {
  return Companion_instance_14;
}
function Scene(group, patient, alone, gentle) {
  patient = patient === VOID ? false : patient;
  alone = alone === VOID ? true : alone;
  gentle = gentle === VOID ? false : gentle;
  this.rh_1 = group;
  this.sh_1 = patient;
  this.th_1 = alone;
  this.uh_1 = gentle;
  this.vh_1 = 0;
  this.wh_1 = this.sh_1 ? 2147483647 : 24 + this.rh_1.mc_1 | 0;
  this.xh_1 = this.rh_1.lc_1.l();
  var tmp = this;
  var tmp_0 = 0;
  var tmp_1 = this.xh_1;
  var tmp_2 = new Int32Array(tmp_1);
  while (tmp_0 < tmp_1) {
    var tmp_3 = tmp_0;
    tmp_2[tmp_3] = this.rh_1.lc_1.k(tmp_3).dd_1 ? -20 : -1073741824;
    tmp_0 = tmp_0 + 1 | 0;
  }
  tmp.yh_1 = tmp_2;
  var tmp_4 = this;
  // Inline function 'kotlin.collections.mutableSetOf' call
  tmp_4.zh_1 = LinkedHashSet_init_$Create$();
  this.ai_1 = new Int32Array(this.xh_1);
  var tmp_5 = this;
  var tmp_6 = 0;
  var tmp_7 = this.xh_1;
  var tmp_8 = new Int32Array(tmp_7);
  while (tmp_6 < tmp_7) {
    tmp_8[tmp_6] = -1073741824;
    tmp_6 = tmp_6 + 1 | 0;
  }
  tmp_5.bi_1 = tmp_8;
  this.ci_1 = get_landings(this.rh_1);
  var tmp_9 = this;
  var tmp_10 = 0;
  var tmp_11 = this.ci_1.l();
  var tmp_12 = new Int32Array(tmp_11);
  while (tmp_10 < tmp_11) {
    tmp_12[tmp_10] = -1073741824;
    tmp_10 = tmp_10 + 1 | 0;
  }
  tmp_9.di_1 = tmp_12;
  this.ei_1 = new Int32Array(this.ci_1.l());
  var tmp_13 = this;
  var tmp_14 = 0;
  var tmp_15 = this.xh_1;
  var tmp_16 = new Int32Array(tmp_15);
  while (tmp_14 < tmp_15) {
    tmp_16[tmp_14] = -1073741824;
    tmp_14 = tmp_14 + 1 | 0;
  }
  tmp_13.fi_1 = tmp_16;
  this.gi_1 = -1073741824;
  this.hi_1 = 0;
  this.ii_1 = -1073741824;
  this.ji_1 = 0;
  this.ki_1 = 0;
  this.li_1 = 0;
  this.mi_1 = false;
  this.ni_1 = false;
  this.oi_1 = false;
  this.pi_1 = !this.th_1;
  this.qi_1 = false;
  this.ri_1 = 3;
}
protoOf(Scene).bj = function () {
  return this.wh_1 === 2147483647 ? this.rh_1.mc_1 : this.wh_1 - this.vh_1 | 0;
};
protoOf(Scene).ui = function () {
  return this.cj() === 0 || this.ni_1 ? 0 : (this.oi_1 && !this.mi_1 && this.ri_1 < 2 ? 2 : 1) - this.li_1 | 0;
};
protoOf(Scene).dj = function () {
  return this.ri_1 < 3 && (this.vh_1 - this.ii_1 | 0) < 120;
};
protoOf(Scene).ej = function () {
  return this.ji_1 > 0;
};
protoOf(Scene).cj = function () {
  var tmp;
  if (this.gi_1 === -1073741824) {
    tmp = 0;
  } else {
    // Inline function 'kotlin.let' call
    var it = (this.vh_1 - this.gi_1 | 0) + 1 | 0;
    tmp = (1 <= it ? it <= 90 : false) ? it : 0;
  }
  return tmp;
};
protoOf(Scene).fj = function () {
  return this.ri_1 > 0 && (this.cj() === 0 ? this.ii_1 === -1073741824 || (this.vh_1 - this.ii_1 | 0) >= 15 : this.oi_1 && !this.ni_1 && this.cj() >= 14);
};
protoOf(Scene).vi = function () {
  var tmp = this.vh_1;
  // Inline function 'kotlin.collections.map' call
  var this_0 = this.yh_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(this_0.length);
  var inductionVariable = 0;
  var last = this_0.length;
  while (inductionVariable < last) {
    var item = this_0[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var tmp_0;
    if (item === -1073741824) {
      tmp_0 = 511;
    } else {
      // Inline function 'kotlin.comparisons.minOf' call
      var a = this.vh_1 - item | 0;
      tmp_0 = Math.min(a, 510);
    }
    var tmp$ret$2 = tmp_0;
    destination.f(tmp$ret$2);
  }
  var tmp_1 = destination;
  var tmp_2 = toSet_0(this.zh_1);
  var tmp_3 = this.cj();
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = get_indices_1(this.ci_1);
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var inductionVariable_0 = tmp0.ra_1;
  var last_0 = tmp0.sa_1;
  if (inductionVariable_0 <= last_0)
    do {
      var element = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var p0 = element;
      if (sits(this, p0)) {
        destination_0.f(element);
      }
    }
     while (!(element === last_0));
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
  var _iterator__ex2g4s = destination_0.g();
  while (_iterator__ex2g4s.h()) {
    var item_0 = _iterator__ex2g4s.i();
    var tmp$ret$9 = this.ci_1.k(item_0).si_1;
    destination_1.f(tmp$ret$9);
  }
  return new Shot(tmp, tmp_1, tmp_2, tmp_3, toSet_0(destination_1), this.hi_1);
};
protoOf(Scene).gj = function () {
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0 = withIndex(this.ci_1);
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var n = element.b9();
    var l = element.c9();
    var side = ((n + this.rh_1.pc_1 | 0) % 2 | 0) === 0 ? -1 : 1;
    var back = this.di_1[n] < (l.ti_1 + 26 | 0) ? side : -side | 0;
    var tmp;
    if (this.di_1[n] === -1073741824) {
      // Inline function 'kotlin.takeIf' call
      var this_0 = ease(this.vh_1 - l.ti_1 | 0, 0.0, 26);
      var tmp_0;
      if (this_0 > 0) {
        tmp_0 = this_0;
      } else {
        tmp_0 = null;
      }
      var tmp0_safe_receiver = tmp_0;
      var tmp_1;
      if (tmp0_safe_receiver == null) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_1 = new Wings(l.si_1, tmp0_safe_receiver, side);
      }
      tmp = tmp_1;
    } else {
      // Inline function 'kotlin.takeIf' call
      var this_1 = ease(this.vh_1 - this.di_1[n] | 0, 0.0, 26);
      var tmp_2;
      if (this_1 < 1) {
        tmp_2 = this_1;
      } else {
        tmp_2 = null;
      }
      var tmp1_safe_receiver = tmp_2;
      var tmp_3;
      if (tmp1_safe_receiver == null) {
        tmp_3 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_3 = new Wings(l.si_1, 1 - tmp1_safe_receiver, back);
      }
      tmp = tmp_3;
    }
    var tmp0_safe_receiver_0 = tmp;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination.f(tmp0_safe_receiver_0);
    }
  }
  return destination;
};
protoOf(Scene).hj = function (guest) {
  return !(sitting(this, guest) == null);
};
protoOf(Scene).ij = function (guest) {
  var tmp0 = this.ci_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.indexOfFirst' call
    var index = 0;
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      if (item.si_1 === guest) {
        tmp$ret$0 = index;
        break $l$block;
      }
      index = index + 1 | 0;
    }
    tmp$ret$0 = -1;
  }
  var n = tmp$ret$0;
  return !get_messy(this.rh_1) || n < 0 || !(this.di_1[n] === -1073741824) ? 0.0 : 1 - this.ei_1[n] / 4;
};
protoOf(Scene).jj = function (target) {
  var tmp;
  if (target instanceof Someone) {
    tmp = poke(this, target.lj_1);
  } else {
    if (target instanceof Pigeon) {
      var n = sitting(this, target.kj_1);
      var tmp_0;
      if (n == null) {
        tmp_0 = Touch_NOTHING_getInstance();
      } else {
        var tmp_1;
        if (get_messy(this.rh_1)) {
          var _array__4zh2yp = this.ei_1;
          _array__4zh2yp[n] = _array__4zh2yp[n] + 1 | 0;
          tmp_1 = _array__4zh2yp[n] < 4;
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp_0 = Touch_WIPE_getInstance();
        } else {
          // Inline function 'kotlin.also' call
          var this_0 = Touch_SHOO_getInstance();
          shoo(this, n);
          this.fi_1[target.kj_1] = this.vh_1;
          tmp_0 = this_0;
        }
      }
      tmp = tmp_0;
    } else {
      if (equals(target, Bomber_instance)) {
        var tmp_2;
        var tmp_3;
        var containsArg = this.cj();
        if (14 <= containsArg ? containsArg <= 78 : false) {
          tmp_3 = !this.ni_1;
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp_2 = smack(this);
        } else {
          // Inline function 'kotlin.also' call
          var this_1 = Touch_NOTHING_getInstance();
          var containsArg_0 = this.cj();
          if (1 <= containsArg_0 ? containsArg_0 < 14 : false)
            this.qi_1 = true;
          tmp_2 = this_1;
        }
        tmp = tmp_2;
      } else {
        noWhenBranchMatchedException();
      }
    }
  }
  return tmp;
};
protoOf(Scene).mj = function (guest) {
  return coerceAtMost_0(this.ai_1[guest] / this.rh_1.lc_1.k(guest).cd_1, 1.0);
};
protoOf(Scene).nj = function (guest) {
  return coerceAtLeast(this.rh_1.lc_1.k(guest).cd_1 - this.ai_1[guest] | 0, 0);
};
protoOf(Scene).oj = function (guest) {
  this.bi_1[guest] = this.vh_1;
  this.yh_1[guest] = this.vh_1;
};
protoOf(Scene).wi = function (front) {
  var tmp0 = get_indices_1(this.rh_1.lc_1);
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var inductionVariable = tmp0.ra_1;
    var last = tmp0.sa_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        if (this.rh_1.lc_1.k(it).bd_1 === front && equals(flaw(this.rh_1, it, this.vi()), Flaw_HIDDEN_getInstance())) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
       while (!(element === last));
    tmp$ret$0 = null;
  }
  return tmp$ret$0;
};
protoOf(Scene).pj = function (at) {
  if (!this.fj())
    return false;
  this.mi_1 = this.cj() > 0;
  var tmp = this;
  var tmp_0;
  if (this.mi_1) {
    // Inline function 'kotlin.comparisons.minOf' call
    var a = this.ki_1;
    tmp_0 = Math.min(a, 5);
  } else {
    tmp_0 = 0;
  }
  tmp.ki_1 = tmp_0;
  this.qi_1 = false;
  this.ri_1 = this.ri_1 - 1 | 0;
  this.pi_1 = true;
  this.gi_1 = this.vh_1;
  this.ni_1 = false;
  this.oi_1 = true;
  this.li_1 = 0;
  this.hi_1 = !this.mi_1 || !(at === this.hi_1) ? at : at === 2 ? 0 : 4 - at | 0;
  this.ii_1 = this.vh_1 + 90 | 0;
  linger(this);
  return true;
};
protoOf(Scene).qj = function () {
  this.vh_1 = this.vh_1 + 1 | 0;
  if (this.ej()) {
    hold(this);
  }
  if (this.th_1 && !this.ej() && get_entrances(this.rh_1).r(this.vh_1) && this.cj() === 0) {
    this.gi_1 = this.vh_1;
    this.ni_1 = false;
    this.oi_1 = false;
    this.mi_1 = false;
    this.li_1 = 0;
    linger(this);
    this.hi_1 = ((this.rh_1.pc_1 + this.vh_1 | 0) % 2 | 0) === 0 ? 0 : 4;
  }
  if (this.qi_1 && this.cj() >= 14) {
    smack(this);
  }
  var tmp0 = get_indices_1(this.ci_1);
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.j();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var inductionVariable = tmp0.ra_1;
    var last = tmp0.sa_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        if (this.di_1[it] === -1073741824 && (this.ci_1.k(it).ti_1 + 26 | 0) === this.vh_1) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
       while (!(element === last));
    tmp$ret$0 = false;
  }
  if (tmp$ret$0) {
    linger(this);
  }
  var now = this.vi();
  this.ji_1 = !(this.wh_1 === 2147483647) && pretty(this.rh_1, now) ? this.ji_1 + 1 | 0 : 0;
  if (this.cj() === 0) {
    this.ni_1 = false;
    this.qi_1 = false;
  }
  this.ki_1 = this.ji_1 > 0 && !this.ni_1 && (now.wf() || (this.mi_1 && this.cj() > 0)) ? this.ki_1 + 1 | 0 : 0;
  if (this.wh_1 === 2147483647 && this.vh_1 > 8192)
    this.vh_1 = 0;
  return this.ji_1 >= (this.pi_1 ? 36 : 18) && now.tf_1 === 0 || this.ki_1 >= (this.oi_1 ? 44 : 90) ? now : this.vh_1 >= this.wh_1 && !this.ni_1 && !coming(this, now) ? shoot(this.rh_1, now) : null;
};
function Someone(guest) {
  this.lj_1 = guest;
}
protoOf(Someone).toString = function () {
  return 'Someone(guest=' + this.lj_1 + ')';
};
protoOf(Someone).hashCode = function () {
  return this.lj_1;
};
protoOf(Someone).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Someone))
    return false;
  if (!(this.lj_1 === other.lj_1))
    return false;
  return true;
};
var static_init_called_14;
function static_init_14() {
  if (static_init_called_14)
    return Unit_instance;
  static_init_called_14 = true;
  Touch_NOTHING_instance = new Touch('NOTHING', 0);
  Touch_POKE_instance = new Touch('POKE', 1);
  Touch_NUDGE_instance = new Touch('NUDGE', 2);
  Touch_WARN_instance = new Touch('WARN', 3);
  Touch_CROSS_instance = new Touch('CROSS', 4);
  Touch_SHOO_instance = new Touch('SHOO', 5);
  Touch_WIPE_instance = new Touch('WIPE', 6);
  Touch_BONK_instance = new Touch('BONK', 7);
  Touch_CLING_instance = new Touch('CLING', 8);
}
var Touch_NOTHING_instance;
var Touch_POKE_instance;
var Touch_NUDGE_instance;
var Touch_WARN_instance;
var Touch_CROSS_instance;
var Touch_SHOO_instance;
var Touch_WIPE_instance;
var Touch_BONK_instance;
var Touch_CLING_instance;
function Touch(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Pigeon(guest) {
  this.kj_1 = guest;
}
protoOf(Pigeon).toString = function () {
  return 'Pigeon(guest=' + this.kj_1 + ')';
};
protoOf(Pigeon).hashCode = function () {
  return this.kj_1;
};
protoOf(Pigeon).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Pigeon))
    return false;
  if (!(this.kj_1 === other.kj_1))
    return false;
  return true;
};
function Bomber() {
}
protoOf(Bomber).toString = function () {
  return 'Bomber';
};
protoOf(Bomber).hashCode = function () {
  return 225397185;
};
protoOf(Bomber).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Bomber))
    return false;
  return true;
};
var Bomber_instance;
function Bomber_getInstance() {
  return Bomber_instance;
}
function Touch_NOTHING_getInstance() {
  static_init_14();
  return Touch_NOTHING_instance;
}
function Touch_POKE_getInstance() {
  static_init_14();
  return Touch_POKE_instance;
}
function Touch_NUDGE_getInstance() {
  static_init_14();
  return Touch_NUDGE_instance;
}
function Touch_WARN_getInstance() {
  static_init_14();
  return Touch_WARN_instance;
}
function Touch_CROSS_getInstance() {
  static_init_14();
  return Touch_CROSS_instance;
}
function Touch_SHOO_getInstance() {
  static_init_14();
  return Touch_SHOO_instance;
}
function Touch_WIPE_getInstance() {
  static_init_14();
  return Touch_WIPE_instance;
}
function Touch_BONK_getInstance() {
  static_init_14();
  return Touch_BONK_instance;
}
function Touch_CLING_getInstance() {
  static_init_14();
  return Touch_CLING_instance;
}
function get_FACELESS() {
  _init_properties_Shoot_kt__35vbgz();
  return FACELESS;
}
var FACELESS;
var static_init_called_15;
function static_init_15() {
  if (static_init_called_15)
    return Unit_instance;
  static_init_called_15 = true;
  Flaw_BOMB_instance = new Flaw('BOMB', 0, 'photobomb!');
  Flaw_SPY_instance = new Flaw('SPY', 1, 'a spy!');
  Flaw_PIE_instance = new Flaw('PIE', 2, 'yuck!');
  Flaw_BIRD_instance = new Flaw('BIRD', 3, 'pigeon!');
  Flaw_CRY_instance = new Flaw('CRY', 4, 'waaah!');
  Flaw_CROSS_instance = new Flaw('CROSS', 5, 'hey!');
  Flaw_GUM_instance = new Flaw('GUM', 6, 'gum!');
  Flaw_SNEEZE_instance = new Flaw('SNEEZE', 7, 'achoo');
  Flaw_TONGUE_instance = new Flaw('TONGUE', 8, 'bleh');
  Flaw_NOSE_instance = new Flaw('NOSE', 9, 'nose!');
  Flaw_YAWN_instance = new Flaw('YAWN', 10, 'yawn');
  Flaw_GIGGLE_instance = new Flaw('GIGGLE', 11, 'haha!');
  Flaw_BLUR_instance = new Flaw('BLUR', 12, 'blurry!');
  Flaw_BLINK_instance = new Flaw('BLINK', 13, 'zzz');
  Flaw_GROUND_instance = new Flaw('GROUND', 14, 'jump!');
  Flaw_PEEK_instance = new Flaw('PEEK', 15, 'peek!');
  Flaw_BORING_instance = new Flaw('BORING', 16, 'boring!');
  Flaw_AWAY_instance = new Flaw('AWAY', 17, 'hello?');
  Flaw_GLUM_instance = new Flaw('GLUM', 18, 'smile!');
  Flaw_HIDDEN_instance = new Flaw('HIDDEN', 19, 'hiding!');
  Flaw_LATE_instance = new Flaw('LATE', 20, 'wait!');
  Flaw_WEAK_instance = new Flaw('WEAK', 21, 'lift!');
}
var Flaw_BOMB_instance;
var Flaw_SPY_instance;
var Flaw_PIE_instance;
var Flaw_BIRD_instance;
var Flaw_CRY_instance;
var Flaw_CROSS_instance;
var Flaw_GUM_instance;
var Flaw_SNEEZE_instance;
var Flaw_TONGUE_instance;
var Flaw_NOSE_instance;
var Flaw_YAWN_instance;
var Flaw_GIGGLE_instance;
var Flaw_BLUR_instance;
var Flaw_BLINK_instance;
var Flaw_GROUND_instance;
var Flaw_PEEK_instance;
var Flaw_BORING_instance;
var Flaw_AWAY_instance;
var Flaw_GLUM_instance;
var Flaw_HIDDEN_instance;
var Flaw_LATE_instance;
var Flaw_WEAK_instance;
function Flaw(name, ordinal, word) {
  Enum.call(this, name, ordinal);
  this.zf_1 = word;
}
protoOf(Flaw).ag = function () {
  return this.v1_1 + (get_FACELESS().r(this) ? 100 : 0) | 0;
};
function Group(guests, time, bomber, twist, shift, special) {
  twist = twist === VOID ? null : twist;
  shift = shift === VOID ? 0 : shift;
  special = special === VOID ? null : special;
  this.lc_1 = guests;
  this.mc_1 = time;
  this.nc_1 = bomber;
  this.oc_1 = twist;
  this.pc_1 = shift;
  this.qc_1 = special;
}
protoOf(Group).xi = function () {
  return first(this.lc_1).ad_1.wc_1;
};
protoOf(Group).toString = function () {
  return 'Group(guests=' + toString_1(this.lc_1) + ', time=' + this.mc_1 + ', bomber=' + this.nc_1 + ', twist=' + toString_0(this.oc_1) + ', shift=' + this.pc_1 + ', special=' + toString_0(this.qc_1) + ')';
};
protoOf(Group).hashCode = function () {
  var result = hashCode_0(this.lc_1);
  result = imul_0(result, 31) + this.mc_1 | 0;
  result = imul_0(result, 31) + this.nc_1 | 0;
  result = imul_0(result, 31) + (this.oc_1 == null ? 0 : this.oc_1.hashCode()) | 0;
  result = imul_0(result, 31) + this.pc_1 | 0;
  result = imul_0(result, 31) + (this.qc_1 == null ? 0 : this.qc_1.hashCode()) | 0;
  return result;
};
protoOf(Group).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Group))
    return false;
  if (!equals(this.lc_1, other.lc_1))
    return false;
  if (!(this.mc_1 === other.mc_1))
    return false;
  if (!(this.nc_1 === other.nc_1))
    return false;
  if (!equals(this.oc_1, other.oc_1))
    return false;
  if (!(this.pc_1 === other.pc_1))
    return false;
  if (!equals(this.qc_1, other.qc_1))
    return false;
  return true;
};
function Shot(at, pokes, cross, bomb, birds, place) {
  cross = cross === VOID ? emptySet() : cross;
  bomb = bomb === VOID ? 0 : bomb;
  birds = birds === VOID ? emptySet() : birds;
  place = place === VOID ? 0 : place;
  this.qf_1 = at;
  this.rf_1 = pokes;
  this.sf_1 = cross;
  this.tf_1 = bomb;
  this.uf_1 = birds;
  this.vf_1 = place;
}
protoOf(Shot).rj = function () {
  return this.vf_1 / 2.0 - 1;
};
protoOf(Shot).wf = function () {
  return this.tf_1 > 0 && bombFace(this).fe(Dial_HOP_getInstance()) > 0.35;
};
protoOf(Shot).sj = function (ticks) {
  var tmp = this.qf_1 + ticks | 0;
  // Inline function 'kotlin.collections.map' call
  var this_0 = this.rf_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp_0;
    if (item === 511) {
      tmp_0 = 511;
    } else {
      // Inline function 'kotlin.comparisons.minOf' call
      var a = item + ticks | 0;
      tmp_0 = Math.min(a, 510);
    }
    var tmp$ret$2 = tmp_0;
    destination.f(tmp$ret$2);
  }
  return new Shot(tmp, destination, this.sf_1, this.tf_1 === 0 ? 0 : this.tf_1 + ticks | 0, this.uf_1, this.vf_1);
};
protoOf(Shot).tj = function (at, pokes, cross, bomb, birds, place) {
  return new Shot(at, pokes, cross, bomb, birds, place);
};
protoOf(Shot).uj = function (at, pokes, cross, bomb, birds, place, $super) {
  at = at === VOID ? this.qf_1 : at;
  pokes = pokes === VOID ? this.rf_1 : pokes;
  cross = cross === VOID ? this.sf_1 : cross;
  bomb = bomb === VOID ? this.tf_1 : bomb;
  birds = birds === VOID ? this.uf_1 : birds;
  place = place === VOID ? this.vf_1 : place;
  return $super === VOID ? this.tj(at, pokes, cross, bomb, birds, place) : $super.tj.call(this, at, pokes, cross, bomb, birds, place);
};
protoOf(Shot).toString = function () {
  return 'Shot(at=' + this.qf_1 + ', pokes=' + toString_1(this.rf_1) + ', cross=' + toString_1(this.sf_1) + ', bomb=' + this.tf_1 + ', birds=' + toString_1(this.uf_1) + ', place=' + this.vf_1 + ')';
};
protoOf(Shot).hashCode = function () {
  var result = this.qf_1;
  result = imul_0(result, 31) + hashCode_0(this.rf_1) | 0;
  result = imul_0(result, 31) + hashCode_0(this.sf_1) | 0;
  result = imul_0(result, 31) + this.tf_1 | 0;
  result = imul_0(result, 31) + hashCode_0(this.uf_1) | 0;
  result = imul_0(result, 31) + this.vf_1 | 0;
  return result;
};
protoOf(Shot).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Shot))
    return false;
  if (!(this.qf_1 === other.qf_1))
    return false;
  if (!equals(this.rf_1, other.rf_1))
    return false;
  if (!equals(this.sf_1, other.sf_1))
    return false;
  if (!(this.tf_1 === other.tf_1))
    return false;
  if (!equals(this.uf_1, other.uf_1))
    return false;
  if (!(this.vf_1 === other.vf_1))
    return false;
  return true;
};
function away_0(_this__u8e3s4, guest, shot) {
  _init_properties_Shoot_kt__35vbgz();
  var tmp = _this__u8e3s4.lc_1.k(guest).ad_1;
  // Inline function 'kotlin.let' call
  var it = shot.rf_1.k(guest);
  var tmp$ret$0 = it === 511 || shot.sf_1.r(guest) ? null : it / 60;
  return away(tmp, tmp$ret$0);
}
function Guest(seed, look, who, behind, need, ready) {
  behind = behind === VOID ? null : behind;
  need = need === VOID ? 1 : need;
  ready = ready === VOID ? false : ready;
  this.yc_1 = seed;
  this.zc_1 = look;
  this.ad_1 = who;
  this.bd_1 = behind;
  this.cd_1 = need;
  this.dd_1 = ready;
}
protoOf(Guest).vj = function (seed, look, who, behind, need, ready) {
  return new Guest(seed, look, who, behind, need, ready);
};
protoOf(Guest).fd = function (seed, look, who, behind, need, ready, $super) {
  seed = seed === VOID ? this.yc_1 : seed;
  look = look === VOID ? this.zc_1 : look;
  who = who === VOID ? this.ad_1 : who;
  behind = behind === VOID ? this.bd_1 : behind;
  need = need === VOID ? this.cd_1 : need;
  ready = ready === VOID ? this.dd_1 : ready;
  return $super === VOID ? this.vj(seed, look, who, behind, need, ready) : $super.vj.call(this, seed, look, who, behind, need, ready);
};
protoOf(Guest).toString = function () {
  return 'Guest(seed=' + this.yc_1 + ', look=' + this.zc_1.toString() + ', who=' + this.ad_1.toString() + ', behind=' + this.bd_1 + ', need=' + this.cd_1 + ', ready=' + this.dd_1 + ')';
};
protoOf(Guest).hashCode = function () {
  var result = this.yc_1;
  result = imul_0(result, 31) + this.zc_1.hashCode() | 0;
  result = imul_0(result, 31) + this.ad_1.hashCode() | 0;
  result = imul_0(result, 31) + (this.bd_1 == null ? 0 : this.bd_1) | 0;
  result = imul_0(result, 31) + this.cd_1 | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.dd_1) | 0;
  return result;
};
protoOf(Guest).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Guest))
    return false;
  if (!(this.yc_1 === other.yc_1))
    return false;
  if (!this.zc_1.equals(other.zc_1))
    return false;
  if (!this.ad_1.equals(other.ad_1))
    return false;
  if (!(this.bd_1 == other.bd_1))
    return false;
  if (!(this.cd_1 === other.cd_1))
    return false;
  if (!(this.dd_1 === other.dd_1))
    return false;
  return true;
};
function flaw(_this__u8e3s4, guest, shot) {
  _init_properties_Shoot_kt__35vbgz();
  return shot.uf_1.r(guest) ? get_messy(_this__u8e3s4) ? Flaw_PIE_getInstance() : Flaw_BIRD_getInstance() : equals(_this__u8e3s4.lc_1.k(guest).ad_1.rc_1, Habit_SPY_getInstance()) ? away_0(_this__u8e3s4, guest, shot) > 0.9 ? null : Flaw_SPY_getInstance() : away_0(_this__u8e3s4, guest, shot) > 0.12 ? Flaw_LATE_getInstance() : flaw_0(_this__u8e3s4.lc_1.k(guest), face(_this__u8e3s4, guest, shot));
}
function face(_this__u8e3s4, guest, shot) {
  _init_properties_Shoot_kt__35vbgz();
  var poked = shot.rf_1.k(guest);
  return act(_this__u8e3s4.lc_1.k(guest).ad_1, shot.qf_1 / 60, poked === 511 ? null : poked / 60, shot.sf_1.r(guest));
}
function missing(_this__u8e3s4, guest, shot) {
  _init_properties_Shoot_kt__35vbgz();
  return !equals(_this__u8e3s4.lc_1.k(guest).ad_1.rc_1, Habit_SPY_getInstance()) && away_0(_this__u8e3s4, guest, shot) > 0.5;
}
function bombFace(shot) {
  _init_properties_Shoot_kt__35vbgz();
  var t = shot.tf_1 / 60;
  var end = 90 / 60;
  var trick = (shot.qf_1 - shot.tf_1 | 0) / 7 | 0;
  // Inline function 'kotlin.also' call
  var this_0 = act(new Manner(null, 0.0, 0.1, 9.0, 0.0, Call_SILLY_getInstance(), trick), t, t + 0.5);
  this_0.ge(Dial_HOP_getInstance(), bump(t, 0.0, 0.16, end - 0.2, end));
  var _index_0__fvwizt = Dial_LEAN_getInstance();
  this_0.ge(_index_0__fvwizt, this_0.fe(_index_0__fvwizt) - 0.18 * shot.rj());
  this_0.ge(Dial_ARM_L_getInstance(), 1.0);
  this_0.ge(Dial_ARM_R_getInstance(), 1.0);
  return this_0;
}
function fine(_this__u8e3s4, shot) {
  _init_properties_Shoot_kt__35vbgz();
  return !shot.wf() && pretty(_this__u8e3s4, shot);
}
function content(_this__u8e3s4, guest, shot) {
  _init_properties_Shoot_kt__35vbgz();
  return flaw(_this__u8e3s4, guest, shot) == null && (_this__u8e3s4.xi().equals(Call_JUMP_getInstance()) || face(_this__u8e3s4, guest, shot).fe(Dial_WORRY_getInstance()) < 0.25);
}
function rest(_this__u8e3s4, guest, shot) {
  _init_properties_Shoot_kt__35vbgz();
  var who = _this__u8e3s4.lc_1.k(guest).ad_1;
  var poked = shot.rf_1.k(guest);
  if (poked === 511 || shot.sf_1.r(guest))
    return 0.0;
  return coerceIn(1 - (poked / 60 - who.sc_1 - who.tc_1) / who.uc_1, 0.0, 1.0);
}
function flaws(_this__u8e3s4, shot) {
  _init_properties_Shoot_kt__35vbgz();
  // Inline function 'kotlin.collections.map' call
  var this_0 = get_indices_1(_this__u8e3s4.lc_1);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.ra_1;
  var last = this_0.sa_1;
  if (inductionVariable <= last)
    do {
      var item = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var it = item;
      var tmp$ret$2 = flaw(_this__u8e3s4, it, shot);
      destination.f(tmp$ret$2);
    }
     while (!(item === last));
  return destination;
}
function flaw_0(guest, face) {
  _init_properties_Shoot_kt__35vbgz();
  var tmp;
  if (face.fe(Dial_TEARS_getInstance()) > 0.3) {
    tmp = Flaw_CRY_getInstance();
  } else {
    if (face.fe(Dial_WORRY_getInstance()) < -0.4) {
      tmp = Flaw_CROSS_getInstance();
    } else {
      if (guest.ad_1.wc_1.equals(Call_JUMP_getInstance())) {
        tmp = face.fe(Dial_HOP_getInstance()) < 0.3 ? Flaw_GROUND_getInstance() : null;
      } else {
        if (guest.ad_1.wc_1.equals(Call_NAP_getInstance())) {
          var tmp_0;
          var tmp0 = face.fe(Dial_LID_L_getInstance());
          // Inline function 'kotlin.comparisons.minOf' call
          var b = face.fe(Dial_LID_R_getInstance());
          if (Math.min(tmp0, b) < 0.7) {
            tmp_0 = Flaw_PEEK_getInstance();
          } else {
            tmp_0 = null;
          }
          tmp = tmp_0;
        } else {
          if (guest.ad_1.wc_1.equals(Call_SILLY_getInstance())) {
            var tmp_1;
            var tmp0_0 = face.fe(Dial_TONGUE_getInstance());
            // Inline function 'kotlin.comparisons.maxOf' call
            var b_0 = face.fe(Dial_CROSS_getInstance());
            if (Math.max(tmp0_0, b_0) < 0.35) {
              tmp_1 = Flaw_BORING_getInstance();
            } else {
              tmp_1 = null;
            }
            tmp = tmp_1;
          } else {
            if (guest.ad_1.wc_1.equals(Call_SERIOUS_getInstance())) {
              tmp = face.fe(Dial_SMILE_getInstance()) > 0.12 || face.fe(Dial_OPEN_getInstance()) > 0.2 ? Flaw_GIGGLE_getInstance() : null;
            } else {
              if (guest.ad_1.wc_1.equals(Call_LIFT_getInstance())) {
                var tmp_2;
                var tmp0_1 = face.fe(Dial_ARM_L_getInstance());
                // Inline function 'kotlin.comparisons.minOf' call
                var b_1 = face.fe(Dial_ARM_R_getInstance());
                if (Math.min(tmp0_1, b_1) < 0.7) {
                  tmp_2 = Flaw_WEAK_getInstance();
                } else {
                  tmp_2 = null;
                }
                tmp = tmp_2;
              } else {
                if (guest.ad_1.wc_1.equals(Call_FREEZE_getInstance())) {
                  tmp = face.fe(Dial_MOVE_getInstance()) > 0.3 ? Flaw_BLUR_getInstance() : null;
                } else {
                  if (face.fe(Dial_BUBBLE_getInstance()) > 0.22) {
                    tmp = Flaw_GUM_getInstance();
                  } else {
                    if (!(guest.bd_1 == null) && face.fe(Dial_HOP_getInstance()) < 0.9) {
                      tmp = Flaw_HIDDEN_getInstance();
                    } else {
                      var tmp_3;
                      if (equals(guest.ad_1.rc_1, Habit_SNEEZE_getInstance())) {
                        // Inline function 'kotlin.math.abs' call
                        var x = face.fe(Dial_PITCH_getInstance());
                        tmp_3 = Math.abs(x) > 0.55;
                      } else {
                        tmp_3 = false;
                      }
                      if (tmp_3) {
                        tmp = Flaw_SNEEZE_getInstance();
                      } else {
                        if (face.fe(Dial_TONGUE_getInstance()) > 0.4) {
                          tmp = Flaw_TONGUE_getInstance();
                        } else {
                          if (equals(guest.ad_1.rc_1, Habit_NOSE_getInstance()) && face.fe(Dial_ARM_R_getInstance()) > 0.45) {
                            tmp = Flaw_NOSE_getInstance();
                          } else {
                            if (equals(guest.ad_1.rc_1, Habit_YAWN_getInstance()) && face.fe(Dial_OPEN_getInstance()) > 0.6) {
                              tmp = Flaw_YAWN_getInstance();
                            } else {
                              var tmp0_2 = face.fe(Dial_LID_L_getInstance());
                              // Inline function 'kotlin.comparisons.maxOf' call
                              var b_2 = face.fe(Dial_LID_R_getInstance());
                              if (Math.max(tmp0_2, b_2) > 0.6) {
                                tmp = Flaw_BLINK_getInstance();
                              } else {
                                var tmp_4;
                                var tmp_5;
                                var tmp_6;
                                var tmp_7;
                                var tmp0_3 = face.fe(Dial_LID_L_getInstance());
                                // Inline function 'kotlin.comparisons.maxOf' call
                                var b_3 = face.fe(Dial_LID_R_getInstance());
                                if (Math.max(tmp0_3, b_3) > 0.32) {
                                  tmp_7 = true;
                                } else {
                                  // Inline function 'kotlin.math.abs' call
                                  var x_0 = face.fe(Dial_PITCH_getInstance());
                                  tmp_7 = Math.abs(x_0) > 0.35;
                                }
                                if (tmp_7) {
                                  tmp_6 = true;
                                } else {
                                  // Inline function 'kotlin.math.abs' call
                                  var x_1 = face.fe(Dial_YAW_getInstance());
                                  tmp_6 = Math.abs(x_1) > 0.3;
                                }
                                if (tmp_6) {
                                  tmp_5 = true;
                                } else {
                                  // Inline function 'kotlin.math.abs' call
                                  var x_2 = face.fe(Dial_LOOK_X_getInstance());
                                  tmp_5 = Math.abs(x_2) > 0.5;
                                }
                                if (tmp_5) {
                                  tmp_4 = true;
                                } else {
                                  // Inline function 'kotlin.math.abs' call
                                  var x_3 = face.fe(Dial_LOOK_Y_getInstance());
                                  tmp_4 = Math.abs(x_3) > 0.6;
                                }
                                if (tmp_4) {
                                  tmp = Flaw_AWAY_getInstance();
                                } else {
                                  if (face.fe(Dial_SMILE_getInstance()) < 0.4) {
                                    tmp = Flaw_GLUM_getInstance();
                                  } else {
                                    tmp = null;
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  return tmp;
}
function pretty(_this__u8e3s4, shot) {
  _init_properties_Shoot_kt__35vbgz();
  var tmp0 = get_indices_1(_this__u8e3s4.lc_1);
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.j();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var inductionVariable = tmp0.ra_1;
    var last = tmp0.sa_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        if (!(flaw(_this__u8e3s4, it, shot) == null)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
       while (!(element === last));
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
}
function shoot(_this__u8e3s4, shot) {
  _init_properties_Shoot_kt__35vbgz();
  // Inline function 'kotlin.collections.map' call
  var this_0 = numberRangeToNumber(0, 9);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.ra_1;
  var last = this_0.sa_1;
  if (inductionVariable <= last)
    do {
      var item = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var p0 = item;
      var tmp$ret$2 = shot.sj(p0);
      destination.f(tmp$ret$2);
    }
     while (!(item === last));
  var tmp = destination;
  var tmp_0 = shoot$lambda(_this__u8e3s4);
  return maxWith(tmp, compareBy([tmp_0, shoot$lambda_0]));
}
function shoot$lambda($this_shoot) {
  return function (s) {
    var tmp0 = flaws($this_shoot, s);
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.j();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = 0;
        break $l$block;
      }
      var count = 0;
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (element == null) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$0 = count;
    }
    return tmp$ret$0 - (s.wf() ? 1 : 0) | 0;
  };
}
function shoot$lambda_0(it) {
  _init_properties_Shoot_kt__35vbgz();
  return -it.qf_1 | 0;
}
function Flaw_BOMB_getInstance() {
  static_init_15();
  return Flaw_BOMB_instance;
}
function Flaw_SPY_getInstance() {
  static_init_15();
  return Flaw_SPY_instance;
}
function Flaw_PIE_getInstance() {
  static_init_15();
  return Flaw_PIE_instance;
}
function Flaw_BIRD_getInstance() {
  static_init_15();
  return Flaw_BIRD_instance;
}
function Flaw_CRY_getInstance() {
  static_init_15();
  return Flaw_CRY_instance;
}
function Flaw_CROSS_getInstance() {
  static_init_15();
  return Flaw_CROSS_instance;
}
function Flaw_GUM_getInstance() {
  static_init_15();
  return Flaw_GUM_instance;
}
function Flaw_SNEEZE_getInstance() {
  static_init_15();
  return Flaw_SNEEZE_instance;
}
function Flaw_TONGUE_getInstance() {
  static_init_15();
  return Flaw_TONGUE_instance;
}
function Flaw_NOSE_getInstance() {
  static_init_15();
  return Flaw_NOSE_instance;
}
function Flaw_YAWN_getInstance() {
  static_init_15();
  return Flaw_YAWN_instance;
}
function Flaw_GIGGLE_getInstance() {
  static_init_15();
  return Flaw_GIGGLE_instance;
}
function Flaw_BLUR_getInstance() {
  static_init_15();
  return Flaw_BLUR_instance;
}
function Flaw_BLINK_getInstance() {
  static_init_15();
  return Flaw_BLINK_instance;
}
function Flaw_GROUND_getInstance() {
  static_init_15();
  return Flaw_GROUND_instance;
}
function Flaw_PEEK_getInstance() {
  static_init_15();
  return Flaw_PEEK_instance;
}
function Flaw_BORING_getInstance() {
  static_init_15();
  return Flaw_BORING_instance;
}
function Flaw_AWAY_getInstance() {
  static_init_15();
  return Flaw_AWAY_instance;
}
function Flaw_GLUM_getInstance() {
  static_init_15();
  return Flaw_GLUM_instance;
}
function Flaw_HIDDEN_getInstance() {
  static_init_15();
  return Flaw_HIDDEN_instance;
}
function Flaw_LATE_getInstance() {
  static_init_15();
  return Flaw_LATE_instance;
}
function Flaw_WEAK_getInstance() {
  static_init_15();
  return Flaw_WEAK_instance;
}
var properties_initialized_Shoot_kt_g2rscx;
function _init_properties_Shoot_kt__35vbgz() {
  if (!properties_initialized_Shoot_kt_g2rscx) {
    properties_initialized_Shoot_kt_g2rscx = true;
    FACELESS = setOf_0([Flaw_PIE_getInstance(), Flaw_BIRD_getInstance(), Flaw_HIDDEN_getInstance(), Flaw_LATE_getInstance()]);
  }
}
function Tally() {
  this.wj_1 = 3;
  this.xj_1 = 0;
  this.yj_1 = 0;
  this.zj_1 = false;
  this.ak_1 = 0;
}
protoOf(Tally).bk = function () {
  return imul_0(this.xj_1, 5) + imul_0(this.yj_1, 2) | 0;
};
protoOf(Tally).ck = function (print, scene) {
  this.zj_1 = (print.lf_1.wf() && scene.oi_1);
  var late = print.jf_1 > 0 && !print.of_1 && !this.zj_1 && scene.dj();
  if (this.zj_1) {
    this.xj_1 = this.xj_1 + 1 | 0;
  }
  if (late) {
    this.yj_1 = this.yj_1 + 1 | 0;
  }
  this.ak_1 = this.zj_1 ? 5 : late ? 2 : 0;
  var tmp;
  if (print.jf_1 > 0) {
    var tmp0 = print.mf_1;
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_0;
      if (isInterface(tmp0, Collection)) {
        tmp_0 = tmp0.j();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (!(element == null) && !(equals(element, Flaw_BOMB_getInstance()) && this.zj_1)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    tmp = tmp$ret$0;
  } else {
    tmp = false;
  }
  if (tmp) {
    this.wj_1 = this.wj_1 - 1 | 0;
  }
};
function digits($this, $receiver, value, count) {
  var v = value;
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < count)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      $receiver.g7(charCodeAt('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-:*$/', v % 41 | 0));
      v = v / 41 | 0;
    }
     while (inductionVariable < count);
}
function Text41() {
  this.hg_1 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-:*$/';
  this.ig_1 = 41;
}
protoOf(Text41).nh = function (bytes) {
  // Inline function 'kotlin.text.buildString' call
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder_init_$Create$_1();
  var nestedLast = bytes.length - 1 | 0;
  var inductionVariable = 0;
  var last = getProgressionLastElement(0, nestedLast, 2);
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 2 | 0;
      var a = bytes[i] & 255;
      if ((i + 1 | 0) < bytes.length) {
        digits(Text41_instance, this_0, imul_0(a, 256) + (bytes[i + 1 | 0] & 255) | 0, 3);
      } else {
        digits(Text41_instance, this_0, a, 2);
      }
    }
     while (!(i === last));
  return this_0.toString();
};
protoOf(Text41).jg = function (text) {
  if ((text.length % 3 | 0) === 1)
    return null;
  // Inline function 'kotlin.collections.mutableListOf' call
  var out = ArrayList_init_$Create$();
  var _iterator__ex2g4s = chunked(text, 3).g();
  while (_iterator__ex2g4s.h()) {
    var part = _iterator__ex2g4s.i();
    // Inline function 'kotlin.text.reversed' call
    // Inline function 'kotlin.text.fold' call
    var accumulator = 0;
    var indexedObject = toString_1(reversed_0(isCharSequence(part) ? part : THROW_CCE()));
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(indexedObject)) {
      var element = charSequenceGet(indexedObject, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var v = accumulator;
      var tmp = imul_0(v, 41);
      // Inline function 'kotlin.also' call
      var this_0 = indexOf_3('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-:*$/', element);
      if (this_0 < 0)
        return null;
      accumulator = tmp + this_0 | 0;
    }
    var value = accumulator;
    if (part.length === 3) {
      if (value > 65535)
        return null;
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = toByte(value >> 8);
      out.f(element_0);
    } else if (value > 255)
      return null;
    // Inline function 'kotlin.collections.plusAssign' call
    var element_1 = toByte(value);
    out.f(element_1);
  }
  return toByteArray(out);
};
var Text41_instance;
function Text41_getInstance() {
  return Text41_instance;
}
var static_init_called_16;
function static_init_16() {
  if (static_init_called_16)
    return Unit_instance;
  static_init_called_16 = true;
  Twist_BIRD_instance = new Twist('BIRD', 0);
  Twist_STRANGER_instance = new Twist('STRANGER', 1);
  Twist_DARK_instance = new Twist('DARK', 2);
  Twist_GHOST_instance = new Twist('GHOST', 3);
}
var Twist_BIRD_instance;
var Twist_STRANGER_instance;
var Twist_DARK_instance;
var Twist_GHOST_instance;
function values_9() {
  static_init_16();
  return [Twist_BIRD_getInstance(), Twist_STRANGER_getInstance(), Twist_DARK_getInstance(), Twist_GHOST_getInstance()];
}
function get_entries_9() {
  static_init_16();
  if ($ENTRIES_9 == null)
    $ENTRIES_9 = enumEntries(values_9());
  return $ENTRIES_9;
}
var $ENTRIES_9;
function Twist(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function dark(_this__u8e3s4, tick) {
  if (!equals(_this__u8e3s4.oc_1, Twist_DARK_getInstance()))
    return false;
  var x = tick - 55 | 0;
  return (0 <= x ? x <= 5 : false) || x >= 20;
}
function Landing(guest, at) {
  this.si_1 = guest;
  this.ti_1 = at;
}
protoOf(Landing).toString = function () {
  return 'Landing(guest=' + this.si_1 + ', at=' + this.ti_1 + ')';
};
protoOf(Landing).hashCode = function () {
  var result = this.si_1;
  result = imul_0(result, 31) + this.ti_1 | 0;
  return result;
};
protoOf(Landing).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Landing))
    return false;
  if (!(this.si_1 === other.si_1))
    return false;
  if (!(this.ti_1 === other.ti_1))
    return false;
  return true;
};
function get_landings(_this__u8e3s4) {
  var rng = new Rng(imul_0(_this__u8e3s4.pc_1, 31));
  if (get_flock(_this__u8e3s4) || get_messy(_this__u8e3s4)) {
    // Inline function 'kotlin.collections.map' call
    var this_0 = get_indices_1(_this__u8e3s4.lc_1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var inductionVariable = this_0.ra_1;
    var last = this_0.sa_1;
    if (inductionVariable <= last)
      do {
        var item = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = item;
        var tmp$ret$2 = new Landing(it, -26);
        destination.f(tmp$ret$2);
      }
       while (!(item === last));
    return destination;
  }
  if (!equals(_this__u8e3s4.oc_1, Twist_BIRD_getInstance()) || _this__u8e3s4.xi().equals(Call_JUMP_getInstance()))
    return emptyList();
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = get_indices_1(_this__u8e3s4.lc_1);
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var inductionVariable_0 = tmp0.ra_1;
  var last_0 = tmp0.sa_1;
  if (inductionVariable_0 <= last_0)
    do {
      var element = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var g = element;
      if (_this__u8e3s4.lc_1.k(g).bd_1 == null && !equals(_this__u8e3s4.lc_1.k(g).ad_1.rc_1, Habit_RUN_getInstance())) {
        destination_0.f(element);
      }
    }
     while (!(element === last_0));
  var places = toMutableList(destination_0);
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var size = _this__u8e3s4.lc_1.l() > 4 ? 2 : 1;
  var list = ArrayList_init_$Create$_0(size);
  // Inline function 'kotlin.repeat' call
  var inductionVariable_1 = 0;
  if (inductionVariable_1 < size)
    do {
      var index = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      var guest = rng.id(places);
      // Inline function 'kotlin.collections.minusAssign' call
      places.s2(guest);
      var tmp$ret$10 = new Landing(guest, (55 + imul_0(index, 70) | 0) + rng.hd(30) | 0);
      list.f(tmp$ret$10);
    }
     while (inductionVariable_1 < size);
  return list;
}
function get_entrances(_this__u8e3s4) {
  return !equals(_this__u8e3s4.oc_1, Twist_STRANGER_getInstance()) || _this__u8e3s4.xi().equals(Call_JUMP_getInstance()) ? emptyList() : listOf_0([45 + (_this__u8e3s4.pc_1 % 30 | 0) | 0, 170 + (_this__u8e3s4.pc_1 % 50 | 0) | 0]);
}
function Twist_BIRD_getInstance() {
  static_init_16();
  return Twist_BIRD_instance;
}
function Twist_STRANGER_getInstance() {
  static_init_16();
  return Twist_STRANGER_instance;
}
function Twist_DARK_getInstance() {
  static_init_16();
  return Twist_DARK_instance;
}
function Twist_GHOST_getInstance() {
  static_init_16();
  return Twist_GHOST_instance;
}
function enlarge($this, print) {
  // Inline function 'kotlin.math.min' call
  var a = window.devicePixelRatio;
  var dense = Math.min(a, 2.0);
  var large = new Photo(print, window.innerWidth * 0.9 * dense, window.innerHeight * 0.9 * dense, VOID, true);
  var inductionVariable = 0;
  var last = print.mf_1.l() - 1 | 0;
  if (inductionVariable <= last)
    do {
      var g = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      large.qk(pen(large.jk_1), g, 1.0);
    }
     while (inductionVariable <= last);
  var box = find('large');
  box.innerHTML = '';
  box.appendChild(large.jk_1);
  ensureNotNull(document.body).setAttribute('data-page', 'large');
  $this.sk_1.fl();
}
function page($this, round) {
  var picture = poster(round);
  find('poster').appendChild(picture);
  var tmp = find('keep');
  tmp.addEventListener('click', Album$page$lambda(picture, round));
  var tmp_0 = find('try');
  tmp_0.addEventListener('click', Album$page$lambda_0);
}
function Album$open$lambda(this$0, $print) {
  return function (it) {
    var tmp;
    if (this$0.rk_1.ml_1 > 60) {
      enlarge(this$0, $print);
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function Album$open$lambda_0(this$0) {
  return function (it) {
    var tmp;
    if (this$0.rk_1.ml_1 > 60) {
      var tmp0_safe_receiver = this$0.rk_1.pm().kh();
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        var this_0 = this$0;
        enlarge(this_0, tmp0_safe_receiver);
      }
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function Album$theirs$lambda(this$0, $round) {
  return function (_unused_var__etf5q3) {
    page(this$0, $round);
    return Unit_instance;
  };
}
function Album$theirs$lambda_0(this$0, $round) {
  return function (_unused_var__etf5q3) {
    page(this$0, $round);
    return Unit_instance;
  };
}
function Album$theirs$lambda_1(e) {
  console.error(e);
  ensureNotNull(document.body).removeAttribute('data-page');
  return Unit_instance;
}
function Album$page$lambda($picture, $round) {
  return function (it) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = name($round.qg_1).toLowerCase();
    keep($picture, 'nobody-blink-' + replace(tmp$ret$0, _Char___init__impl__6a9atx(32), _Char___init__impl__6a9atx(45)) + '.png', 'I had one job: nobody blinks. https://jacobdackman.github.io/nobody-blink/');
    return Unit_instance;
  };
}
function Album$page$lambda_0(it) {
  window.history.replaceState(null, '', window.location.pathname + window.location.search);
  ensureNotNull(document.body).removeAttribute('data-page');
  return Unit_instance;
}
function Album(game, sound, book, say) {
  this.rk_1 = game;
  this.sk_1 = sound;
  this.tk_1 = book;
  this.uk_1 = say;
  this.vk_1 = 0.0;
  this.wk_1 = 0.0;
}
protoOf(Album).qm = function () {
  this.sk_1.rm();
  var box = find('prints');
  box.innerHTML = '';
  var wide = window.innerWidth > window.innerHeight;
  var iterator = this.rk_1.pm().lh().g();
  var index = 0;
  while (iterator.h()) {
    var n = index;
    index = index + 1 | 0;
    var print = iterator.i();
    var small = wide ? new Photo(print, 440.0, 400.0) : new Photo(print, 400.0, 360.0);
    var tmp = document.createElement('figure');
    var figure = tmp instanceof HTMLElement ? tmp : THROW_CCE();
    figure.style.animationDelay = '' + n * 0.12 + 's';
    figure.appendChild(small.jk_1);
    var inductionVariable = 0;
    var last = print.mf_1.l() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var g = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        small.qk(pen(small.jk_1), g, 1.0);
      }
       while (inductionVariable <= last);
    var note = document.createElement('figcaption');
    note.textContent = '\u2605 ' + print.cg();
    figure.appendChild(note);
    figure.addEventListener('click', Album$open$lambda(this, print));
    box.appendChild(figure);
  }
  var score = this.rk_1.pm().ng_1;
  var rival = this.rk_1.tl_1;
  var tmp0 = this.tk_1.tm();
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.indexOfLast' call
    var iterator_0 = tmp0.q(tmp0.l());
    while (iterator_0.g3()) {
      var it = iterator_0.i3();
      if (it.qg_1 === this.rk_1.pm().qg_1 && it.ng_1 === score) {
        tmp$ret$0 = iterator_0.h3();
        break $l$block;
      }
    }
    tmp$ret$0 = -1;
  }
  var rank = tmp$ret$0 + 1 | 0;
  var stars = score === 1 ? '1 star' : '' + score + ' stars';
  var far = this.rk_1.ql_1.l() === 24 ? 'The whole film!' : 'Picture ' + this.rk_1.ql_1.l() + ' of 24';
  this.uk_1('score', rival == null ? stars : this.rk_1.um() > this.rk_1.vm() ? 'You win!' : this.rk_1.um() === this.rk_1.vm() ? 'A draw!' : 'Your friend wins!');
  this.uk_1('rank', !(rival == null) ? '' + this.rk_1.um() + ' to ' + this.rk_1.vm() : far);
  var best = this.tk_1.wm().l() < 2 ? '' : rank === 1 ? 'Best today!' : 'Best today: ' + first(this.tk_1.tm()).ng_1;
  this.uk_1('bombs', !(rival == null) ? 'Photobombs: \u2605 ' + this.rk_1.ul_1 + ' to \u2605 ' + this.rk_1.bk() : this.xm() && this.rk_1.bk() > 0 ? 'Your friend starts with \u2605 ' + this.rk_1.bk() : best);
  this.uk_1('again', this.xm() ? 'Swap places!' : !(rival == null) ? 'Rematch!' : this.tk_1.ym() ? 'Again!' : 'Next, please!');
  ensureNotNull(document.body).setAttribute('data-phase', 'album');
  // Inline function 'kotlin.math.min' call
  var a = window.devicePixelRatio;
  var dense = Math.min(a, 2.0);
  var top = find('hero');
  top.innerHTML = '';
  var space = top.getBoundingClientRect();
  var picture = hero(this.rk_1.pm(), space.width * dense, space.height * dense);
  picture.addEventListener('click', Album$open$lambda_0(this));
  top.appendChild(picture);
  var note_0 = document.createElement('figcaption');
  var tmp0_safe_receiver = this.rk_1.pm().kh();
  var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.cg();
  var tmp_0;
  if (tmp1_safe_receiver == null) {
    tmp_0 = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_1;
    if (tmp1_safe_receiver > 0) {
      tmp_1 = tmp1_safe_receiver;
    } else {
      tmp_1 = null;
    }
    tmp_0 = tmp_1;
  }
  var tmp2_safe_receiver = tmp_0;
  var tmp_2;
  if (tmp2_safe_receiver == null) {
    tmp_2 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_2 = '\u2605 ' + tmp2_safe_receiver;
  }
  // Inline function 'kotlin.text.orEmpty' call
  var tmp0_elvis_lhs = tmp_2;
  note_0.textContent = tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
  top.appendChild(note_0);
  this.zm();
};
protoOf(Album).xm = function () {
  return this.rk_1.an() && this.rk_1.tl_1 == null;
};
protoOf(Album).zm = function () {
  var round = this.rk_1.pm();
  this.uk_1('name', name(round.qg_1));
  this.sk_1.bn(look(round.qg_1));
  this.wk_1 = this.vk_1;
  var code = ensureNotNull(Companion_getInstance_12().hf('https://jacobdackman.github.io/nobody-blink/#' + round.mh()));
  var tmp = find('code');
  var box = tmp instanceof HTMLCanvasElement ? tmp : THROW_CCE();
  var dot = 4;
  box.width = imul_0(code.df_1 + 8 | 0, dot);
  box.height = box.width;
  var p = pen(box);
  // Inline function 'blink.web.fill' call
  p.fillStyle = '#ffffff';
  p.beginPath();
  p.rect(0.0, 0.0, box.width, box.height);
  p.fill();
  // Inline function 'blink.web.fill' call
  p.fillStyle = '#211a38';
  p.beginPath();
  var inductionVariable = 0;
  var last = code.df_1;
  if (inductionVariable < last)
    do {
      var y = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var inductionVariable_0 = 0;
      var last_0 = code.df_1;
      if (inductionVariable_0 < last_0)
        do {
          var x = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (code.if(x, y)) {
            p.rect((x + 4.0) * dot, (y + 4.0) * dot, dot, dot);
          }
        }
         while (inductionVariable_0 < last_0);
    }
     while (inductionVariable < last);
  p.fill();
};
protoOf(Album).cn = function (now) {
  this.vk_1 = now;
  ensureNotNull(document.body).classList.toggle('ready', this.rk_1.ml_1 > 60);
  var tmp = find('me');
  var c = tmp instanceof HTMLCanvasElement ? tmp : THROW_CCE();
  var p = pen(c);
  p.clearRect(0.0, 0.0, c.width, c.height);
  var look_0 = look(this.rk_1.pm().qg_1).yd(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, number(this.rk_1.pm().qg_1));
  var t = this.vk_1 - this.wk_1;
  var who = new Manner(null, 0.0, 0.2, 2.2, (new Rng(this.rk_1.pm().qg_1)).ae());
  var tmp_0 = 3 + t;
  // Inline function 'kotlin.takeIf' call
  var this_0 = t - 0.6;
  var tmp_1;
  if (this_0 >= 0) {
    tmp_1 = this_0;
  } else {
    tmp_1 = null;
  }
  var tmp0_safe_receiver = tmp_1;
  var tmp_2;
  if (tmp0_safe_receiver == null) {
    tmp_2 = null;
  } else {
    // Inline function 'kotlin.mod' call
    var r = tmp0_safe_receiver % 4.0;
    var tmp_3;
    var tmp_4;
    if (!(r === 0.0)) {
      // Inline function 'kotlin.math.sign' call
      var tmp_5 = sign(r);
      // Inline function 'kotlin.math.sign' call
      tmp_4 = !(tmp_5 === sign(4.0));
    } else {
      tmp_4 = false;
    }
    if (tmp_4) {
      tmp_3 = r + 4.0;
    } else {
      tmp_3 = r;
    }
    tmp_2 = tmp_3;
  }
  var face = act(who, tmp_0, tmp_2);
  var drop = 1 - ease(t, 0.0, 0.25);
  face.ge(Dial_HOP_getInstance(), drop);
  var _index_0__fvwizt = Dial_STRETCH_getInstance();
  var tmp_6 = face.fe(_index_0__fvwizt);
  var tmp_7 = -0.25;
  // Inline function 'kotlin.math.abs' call
  var x = t - 0.32;
  // Inline function 'kotlin.math.max' call
  var b = 1 - Math.abs(x) * 7;
  var tmp$ret$6 = Math.max(0.0, b);
  face.ge(_index_0__fvwizt, tmp_6 + tmp_7 * tmp$ret$6);
  var tmp2 = c.width / 2.0;
  var tmp4 = c.height - 14.0;
  var tmp0 = 300 / (look_0.ld_1 + 60);
  // Inline function 'kotlin.math.min' call
  var b_0 = 300 / (look_0.nd_1 * 2.7);
  // Inline function 'blink.web.at' call
  var scale = Math.min(tmp0, b_0);
  p.save();
  p.translate(tmp2, tmp4);
  if (!(scale === 1.0)) {
    p.scale(scale, scale);
  }
  figure(p, look_0, face, null, 330.0);
  p.restore();
};
protoOf(Album).dn = function (round) {
  ensureNotNull(document.body).setAttribute('data-page', 'theirs');
  this.uk_1('theirs-name', "You're " + name(round.qg_1) + '!');
  // Inline function 'kotlin.js.asDynamic' call
  var fonts = document.fonts;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$1 = [fonts.load("40px 'Lilita One'"), fonts.load('700 30px Figtree')];
  var tmp = Album$theirs$lambda(this, round);
  Promise.all(tmp$ret$1).then(tmp, Album$theirs$lambda_0(this, round)).catch(Album$theirs$lambda_1);
};
protoOf(Album).en = function () {
  return poster(this.rk_1.pm());
};
function keep(picture, name, text) {
  // Inline function 'kotlin.js.asDynamic' call
  return picture.toBlob(keep$lambda(name, text), 'image/png');
}
function keep$lambda$lambda$lambda($a) {
  return function () {
    return URL.revokeObjectURL($a.href);
  };
}
function keep$lambda$lambda($blob, $name) {
  return function () {
    // Inline function 'kotlin.js.asDynamic' call
    var a = document.createElement('a');
    a.href = URL.createObjectURL($blob);
    a.download = $name;
    a.click();
    var tmp = window;
    return tmp.setTimeout(keep$lambda$lambda$lambda(a), 10000);
  };
}
function keep$lambda$lambda_0($save) {
  return function (e) {
    var tmp;
    if (e.name != 'AbortError') {
      $save();
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function keep$lambda($name, $text) {
  return function (blob) {
    var save = keep$lambda$lambda(blob, $name);
    var file = function (b, n) {
      try {
        return new File([b], n, {type: 'image/png'});
      } catch (e) {
        return null;
      }
    }(blob, $name);
    // Inline function 'kotlin.js.asDynamic' call
    var navigator = window.navigator;
    var touch = window.matchMedia('(pointer: coarse)').matches;
    var tmp;
    var tmp_0;
    if (touch && file != null && navigator.canShare) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.also' call
      var this_0 = {};
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      this_0.files = [file];
      tmp_0 = navigator.canShare(this_0) == true;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      var what = {};
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      what.files = [file];
      what.text = $text;
      tmp = navigator.share(what).catch(keep$lambda$lambda_0(save));
    } else {
      tmp = save();
    }
    return tmp;
  };
}
function awake() {
  var held = {_v: null};
  var _iterator__ex2g4s = listOf_0(['pointerdown', 'keydown']).g();
  while (_iterator__ex2g4s.h()) {
    var what = _iterator__ex2g4s.i();
    var tmp = window;
    tmp.addEventListener(what, awake$lambda(held));
  }
  var tmp_0 = document;
  tmp_0.addEventListener('visibilitychange', awake$lambda_0(held));
}
function full() {
  // Inline function 'kotlin.js.asDynamic' call
  var page = document;
  if (page.fullscreenElement != null) {
    page.exitFullscreen();
  } else if (page.documentElement.requestFullscreen != undefined) {
    page.documentElement.requestFullscreen().catch(full$lambda);
  }
}
function awake$hold$lambda($held) {
  return function (it) {
    $held._v = it;
    return Unit_instance;
  };
}
function awake$hold$lambda_0(_unused_var__etf5q3) {
  return Unit_instance;
}
function awake$hold(held) {
  // Inline function 'kotlin.js.asDynamic' call
  var lock = window.navigator.wakeLock;
  var tmp;
  var tmp_0;
  if (lock == undefined) {
    tmp_0 = true;
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    tmp_0 = document.hidden == true;
  }
  if (tmp_0) {
    tmp = true;
  } else {
    tmp = (held._v != null && held._v.released == false);
  }
  if (tmp)
    return Unit_instance;
  lock.request('screen').then(awake$hold$lambda(held)).catch(awake$hold$lambda_0);
}
function awake$lambda($held) {
  return function (it) {
    awake$hold($held);
    return Unit_instance;
  };
}
function awake$lambda_0($held) {
  return function (it) {
    var tmp;
    if ($held._v != null) {
      awake$hold($held);
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function full$lambda(_unused_var__etf5q3) {
  return Unit_instance;
}
function full$ref() {
  return constructCallableReference(function () {
    full();
    return Unit_instance;
  }, 0, 0, 2, 'full');
}
function Book$Entry$round$delegate$lambda(this$0) {
  return function () {
    return Companion_getInstance_13().jg(this$0.gn_1);
  };
}
function Book$Entry$_get_round_$ref_a2q5l1() {
  return constructCallableReference(function (p0) {
    return p0.pm();
  }, 1, 0, 3);
}
function two($this, n) {
  return padStart(n.toString(), 2, _Char___init__impl__6a9atx(48));
}
function Book$Companion$somebody$lambda() {
  return Default_getInstance().t(16777216);
}
function Entry_0(day, code) {
  this.fn_1 = day;
  this.gn_1 = code;
  var tmp = this;
  tmp.hn_1 = lazy(Book$Entry$round$delegate$lambda(this));
}
protoOf(Entry_0).pm = function () {
  var tmp0 = this.hn_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('round', 1, tmp, Book$Entry$_get_round_$ref_a2q5l1(), null);
  return tmp0.p1();
};
function save($this) {
  $l$loop: while (true) {
    var tmp;
    var tmp_0 = Store_getInstance();
    var tmp_1 = $this.sm_1;
    if (!tmp_0.jn('blink.book', joinToString_0(tmp_1, '\n', VOID, VOID, VOID, VOID, Book$save$lambda))) {
      tmp = $this.sm_1.l() > 100;
    } else {
      tmp = false;
    }
    if (!tmp) {
      break $l$loop;
    }
    $this.sm_1 = drop($this.sm_1, $this.sm_1.l() / 10 | 0);
  }
}
function load($this) {
  // Inline function 'kotlin.text.orEmpty' call
  var tmp0_elvis_lhs = Store_getInstance().kn('blink.book');
  var tmp$ret$0 = tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0 = lines(tmp$ret$0);
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    // Inline function 'kotlin.takeIf' call
    var this_0 = split(element, [' ']);
    var tmp;
    if (this_0.l() === 2) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    var tmp0_safe_receiver = tmp;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_0 = new Entry_0(tmp0_safe_receiver.k(0), tmp0_safe_receiver.k(1));
    }
    var tmp0_safe_receiver_0 = tmp_0;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination.f(tmp0_safe_receiver_0);
    }
  }
  return destination;
}
function Companion_15() {
  this.ln_1 = 'blink.book';
  this.mn_1 = 'blink.event';
  this.nn_1 = 'blink.lock';
  this.on_1 = 'blink.team';
}
protoOf(Companion_15).pn = function () {
  // Inline function 'kotlin.let' call
  var d = new Date();
  return '' + d.getFullYear() + '-' + two(Companion_instance_15, d.getMonth() + 1 | 0) + '-' + two(Companion_instance_15, d.getDate());
};
protoOf(Companion_15).qn = function () {
  var tmp0 = generateSequence(Book$Companion$somebody$lambda);
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.sequences.first' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (!(look(element).td_1 == null)) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    throw NoSuchElementException_init_$Create$_0('Sequence contains no element matching the predicate.');
  }
  return tmp$ret$0;
};
var Companion_instance_15;
function Companion_getInstance_15() {
  return Companion_instance_15;
}
function sam$kotlin_Comparator$0_3(function_0) {
  this.rn_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_3).c8 = function (a, b) {
  return this.rn_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_3).compare = function (a, b) {
  return this.c8(a, b);
};
protoOf(sam$kotlin_Comparator$0_3).e2 = function () {
  return this.rn_1;
};
protoOf(sam$kotlin_Comparator$0_3).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.e2(), other.e2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_3).hashCode = function () {
  return hashCode_0(this.e2());
};
function Book$lambda(this$0) {
  return function (it) {
    var tmp;
    // Inline function 'kotlin.js.asDynamic' call
    if (it.key == 'blink.book') {
      this$0.sm_1 = load(this$0);
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function Book$best$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = b.ng_1;
  var tmp$ret$2 = a.ng_1;
  return compareValues(tmp, tmp$ret$2);
}
function Book$table$lambda(e) {
  var tmp0_safe_receiver = e.pm();
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = e.fn_1 + ',' + name(tmp0_safe_receiver.qg_1) + ',' + tmp0_safe_receiver.ng_1 + ',' + e.gn_1 + '\n';
  }
  // Inline function 'kotlin.text.orEmpty' call
  var tmp0_elvis_lhs = tmp;
  return tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
}
function Book$save$lambda(it) {
  return it.fn_1 + ' ' + it.gn_1;
}
function Book() {
  this.sm_1 = load(this);
  var tmp = window;
  tmp.addEventListener('storage', Book$lambda(this));
}
protoOf(Book).l = function () {
  return this.sm_1.l();
};
protoOf(Book).sn = function (value) {
  var tmp = Store_getInstance();
  // Inline function 'kotlin.text.ifEmpty' call
  var this_0 = Companion_getInstance_13().fh(value);
  var tmp_0;
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(this_0) === 0) {
    tmp_0 = null;
  } else {
    tmp_0 = this_0;
  }
  var tmp$ret$0 = tmp_0;
  tmp.tn('blink.event', tmp$ret$0);
};
protoOf(Book).un = function () {
  // Inline function 'kotlin.text.orEmpty' call
  var tmp0_elvis_lhs = Store_getInstance().kn('blink.event');
  return tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
};
protoOf(Book).vn = function (value) {
  var tmp = Store_getInstance();
  tmp.tn('blink.team', value == null ? null : value.u1_1);
};
protoOf(Book).wn = function () {
  var tmp0 = get_entries_3();
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element.u1_1 === Store_getInstance().kn('blink.team')) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  return tmp$ret$0;
};
protoOf(Book).xn = function (value) {
  var tmp = Store_getInstance();
  // Inline function 'kotlin.text.trim' call
  // Inline function 'kotlin.text.ifEmpty' call
  var this_0 = toString_1(trim(isCharSequence(value) ? value : THROW_CCE()));
  var tmp_0;
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(this_0) === 0) {
    tmp_0 = null;
  } else {
    tmp_0 = this_0;
  }
  var tmp$ret$1 = tmp_0;
  tmp.tn('blink.lock', tmp$ret$1);
};
protoOf(Book).yn = function () {
  // Inline function 'kotlin.text.orEmpty' call
  var tmp0_elvis_lhs = Store_getInstance().kn('blink.lock');
  return tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
};
protoOf(Book).wm = function () {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.sm_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (element.fn_1 === Companion_instance_15.pn()) {
      destination.f(element);
    }
  }
  return destination;
};
protoOf(Book).zn = function () {
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0 = take(asReversed(this.sm_1), 40);
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp0_safe_receiver = element.pm();
    var tmp0_safe_receiver_0 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.qg_1;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination.f(tmp0_safe_receiver_0);
    }
  }
  var all = distinct(destination);
  // Inline function 'kotlin.also' call
  var this_0 = toMutableSet(plus(take(all, 1), shuffled(drop(all, 1))));
  while (this_0.l() < 6) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element_0 = Companion_instance_15.qn();
    this_0.f(element_0);
  }
  return take(this_0, 6);
};
protoOf(Book).ao = function (guest) {
  var tmp0 = take(asReversed(this.sm_1), 40);
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.j();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp0_safe_receiver = element.pm();
      if ((tmp0_safe_receiver == null ? null : tmp0_safe_receiver.qg_1) === guest) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
};
protoOf(Book).bo = function () {
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0 = this.wm();
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp0_safe_receiver = element.pm();
    var tmp0_safe_receiver_0 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.qg_1;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination.f(tmp0_safe_receiver_0);
    }
  }
  return distinct(destination);
};
protoOf(Book).ym = function () {
  return window.matchMedia('(pointer:coarse) and (max-width:700px),(pointer:coarse) and (max-height:480px)').matches;
};
protoOf(Book).i = function () {
  var tmp0_safe_receiver = lastOrNull(this.sm_1);
  var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.pm();
  var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.qg_1;
  var tmp;
  if (tmp2_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_0;
    if (this.ym()) {
      tmp_0 = tmp2_safe_receiver;
    } else {
      tmp_0 = null;
    }
    tmp = tmp_0;
  }
  var tmp3_elvis_lhs = tmp;
  return tmp3_elvis_lhs == null ? Companion_instance_15.qn() : tmp3_elvis_lhs;
};
protoOf(Book).tm = function () {
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0 = this.wm();
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp0_safe_receiver = element.pm();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination.f(tmp0_safe_receiver);
    }
  }
  // Inline function 'kotlin.collections.sortedByDescending' call
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp = Book$best$lambda;
  var tmp$ret$8 = new sam$kotlin_Comparator$0_3(tmp);
  return sortedWith(destination, tmp$ret$8);
};
protoOf(Book).co = function (round) {
  this.sm_1 = plus_0(this.sm_1, new Entry_0(Companion_instance_15.pn(), round.mh()));
  save(this);
};
protoOf(Book).do = function (round) {
  this.sm_1 = plus_0(dropLast(this.sm_1, 1), new Entry_0(Companion_instance_15.pn(), round.mh()));
  save(this);
};
protoOf(Book).v2 = function () {
  this.sm_1 = emptyList();
  save(this);
};
protoOf(Book).eo = function () {
  var tmp = this.sm_1;
  return 'day,guest,stars,code\n' + joinToString_0(tmp, '', VOID, VOID, VOID, VOID, Book$table$lambda);
};
function at(_this__u8e3s4, group, shot, width) {
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(_this__u8e3s4, 10));
  var _iterator__ex2g4s = _this__u8e3s4.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var away = away_0(group, item.fo_1, shot);
    var tmp;
    if (away <= 0) {
      tmp = item;
    } else {
      var right = item.go_1 >= width / 2;
      var tmp_0;
      if (get_shy(group)) {
        var tmp$ret$3;
        $l$block: {
          // Inline function 'kotlin.collections.count' call
          var tmp_1;
          if (isInterface(_this__u8e3s4, Collection)) {
            tmp_1 = _this__u8e3s4.j();
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$3 = 0;
            break $l$block;
          }
          var count = 0;
          var _iterator__ex2g4s_0 = _this__u8e3s4.g();
          while (_iterator__ex2g4s_0.h()) {
            var element = _iterator__ex2g4s_0.i();
            if (element.ho_1 === item.ho_1 && element.go_1 >= width / 2 === right && (right ? element.go_1 > item.go_1 : element.go_1 < item.go_1)) {
              count = count + 1 | 0;
              checkCountOverflow(count);
            }
          }
          tmp$ret$3 = count;
        }
        tmp_0 = tmp$ret$3;
      } else {
        tmp_0 = 0;
      }
      var before = tmp_0;
      // Inline function 'kotlin.let' call
      var it = equals(group.lc_1.k(item.fo_1).ad_1.rc_1, Habit_SPY_getInstance()) ? -170.0 : 6 + before * 84.0;
      var edge = right ? width - it * item.io_1 : it * item.io_1;
      tmp = new Place(item.fo_1, item.go_1 + (edge - item.go_1) * away, item.ho_1, item.io_1, item.jo_1, item.ko_1);
    }
    var tmp$ret$2 = tmp;
    destination.f(tmp$ret$2);
  }
  return destination;
}
function spot(_this__u8e3s4, group, places, faces) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.first' call
    var _iterator__ex2g4s = places.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element.fo_1 === _this__u8e3s4.oh_1) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
  }
  var _destruct__k2r9zo = spot_0(group, tmp$ret$0, faces.k(_this__u8e3s4.oh_1));
  var x = _destruct__k2r9zo.b9();
  var y = _destruct__k2r9zo.c9();
  var r = _destruct__k2r9zo.yb();
  var far = 1 - _this__u8e3s4.ph_1;
  return new Triple(x + _this__u8e3s4.qh_1 * far * 560 * r / 70, y - far * far * 620 * r / 70, r);
}
function pigeon(_this__u8e3s4, flight, group, tick, places, faces) {
  var _destruct__k2r9zo = spot(flight, group, places, faces);
  var x = _destruct__k2r9zo.b9();
  var y = _destruct__k2r9zo.c9();
  var r = _destruct__k2r9zo.yb();
  var far = 1 - flight.ph_1;
  // Inline function 'kotlin.math.sin' call
  var x_0 = tick * 0.5;
  var tmp4 = y - Math.sin(x_0) * 9 * ease(far, 0.0, 0.2);
  // Inline function 'blink.web.at' call
  var scale = r / 70 * 1.12;
  _this__u8e3s4.save();
  _this__u8e3s4.translate(x, tmp4);
  if (!(scale === 1.0)) {
    _this__u8e3s4.scale(scale, scale);
  }
  if (flight.qh_1 > 0) {
    _this__u8e3s4.scale(-1.0, 1.0);
  }
  var fly = ease(far, 0.02, 0.15);
  // Inline function 'kotlin.math.sin' call
  var x_1 = tick * 0.9;
  var flap = Math.sin(x_1);
  if (fly > 0) {
    // Inline function 'blink.web.at' call
    var y_0 = -20.0;
    _this__u8e3s4.save();
    _this__u8e3s4.translate(0.0, y_0);
    if (!(1.0 === 1.0)) {
      _this__u8e3s4.scale(1.0, 1.0);
    }
    _this__u8e3s4.rotate(-0.5 * fly - flap * 0.7 * fly);
    // Inline function 'blink.web.inked' call
    _this__u8e3s4.beginPath();
    _this__u8e3s4.moveTo(-10.0, 0.0);
    _this__u8e3s4.quadraticCurveTo(-40.0, -120.0 * fly, 40.0, -110.0 * fly);
    _this__u8e3s4.quadraticCurveTo(60.0, -30.0, 20.0, 10.0);
    _this__u8e3s4.closePath();
    _this__u8e3s4.fillStyle = '#8b96b6';
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = 5.0;
    _this__u8e3s4.stroke();
    _this__u8e3s4.restore();
  }
  var _iterator__ex2g4s = listOf_0([-1, 1]).g();
  while (_iterator__ex2g4s.h()) {
    var side = _iterator__ex2g4s.i();
    // Inline function 'blink.web.line' call
    _this__u8e3s4.strokeStyle = '#f4801f';
    _this__u8e3s4.lineWidth = 7.0;
    _this__u8e3s4.beginPath();
    _this__u8e3s4.moveTo(side * 16.0, 60.0);
    _this__u8e3s4.lineTo(side * 18.0, 84.0);
    _this__u8e3s4.lineTo(side * 18.0 + 14, 86.0);
    _this__u8e3s4.stroke();
  }
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-50.0, 20.0);
  _this__u8e3s4.lineTo(-112.0, 44.0);
  _this__u8e3s4.lineTo(-104.0, 66.0);
  _this__u8e3s4.lineTo(-40.0, 56.0);
  _this__u8e3s4.closePath();
  _this__u8e3s4.fillStyle = '#7f8bb0';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.0;
  _this__u8e3s4.stroke();
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, 0.0, 12.0, 72.0, 60.0);
  _this__u8e3s4.fillStyle = '#aab4cf';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.0;
  _this__u8e3s4.stroke();
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, 34.0, -30.0, 40.0, 38.0);
  _this__u8e3s4.fillStyle = '#5cc9b2';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.0;
  _this__u8e3s4.stroke();
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = '#aab4cf';
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, 30.0, -48.0, 33.0, 22.0);
  _this__u8e3s4.fill();
  // Inline function 'blink.web.line' call
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.0;
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, 34.0, -30.0, 40.0, 38.0);
  _this__u8e3s4.stroke();
  var _iterator__ex2g4s_0 = listOf_0([to(20.0, -3.0), to(52.0, 4.0)]).g();
  while (_iterator__ex2g4s_0.h()) {
    var _destruct__k2r9zo_0 = _iterator__ex2g4s_0.i();
    var ex = _destruct__k2r9zo_0.b9();
    var look = _destruct__k2r9zo_0.c9();
    // Inline function 'blink.web.inked' call
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, ex, -44.0, 14.0);
    _this__u8e3s4.fillStyle = '#fffdf6';
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = 4.0;
    _this__u8e3s4.stroke();
    // Inline function 'blink.web.fill' call
    _this__u8e3s4.fillStyle = '#211a38';
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, ex + look, -43.0, 5.0);
    _this__u8e3s4.fill();
  }
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  corners(_this__u8e3s4, new Float64Array([28.0, -28.0, 48.0, -28.0, 40.0, -6.0]));
  _this__u8e3s4.fillStyle = '#ffb02e';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 4.5;
  _this__u8e3s4.stroke();
  // Inline function 'blink.web.at' call
  var x_2 = -14.0;
  _this__u8e3s4.save();
  _this__u8e3s4.translate(x_2, 0.0);
  if (!(1.0 === 1.0)) {
    _this__u8e3s4.scale(1.0, 1.0);
  }
  _this__u8e3s4.rotate(0.15 + fly * (0.9 + flap * 0.8));
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-34.0, -8.0);
  _this__u8e3s4.quadraticCurveTo(0.0, -34.0, 34.0, 0.0);
  _this__u8e3s4.quadraticCurveTo(20.0, 44.0, -44.0, 40.0);
  _this__u8e3s4.closePath();
  _this__u8e3s4.fillStyle = '#8b96b6';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.0;
  _this__u8e3s4.stroke();
  // Inline function 'blink.web.line' call
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 4.0;
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-24.0, 24.0);
  _this__u8e3s4.quadraticCurveTo(0.0, 26.0, 14.0, 10.0);
  _this__u8e3s4.stroke();
  _this__u8e3s4.restore();
  _this__u8e3s4.restore();
}
function pie(_this__u8e3s4, x, y, r, left, turn) {
  // Inline function 'blink.web.at' call
  var scale = r / 70 * (0.62 + 0.38 * left);
  _this__u8e3s4.save();
  _this__u8e3s4.translate(x, y);
  if (!(scale === 1.0)) {
    _this__u8e3s4.scale(scale, scale);
  }
  var rng = new Rng(imul_0(turn, 71) + 5 | 0);
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$_0(11);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 11)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$6 = rng.zd(0.82, 1.22);
      list.f(tmp$ret$6);
    }
     while (inductionVariable < 11);
  var spikes = list;
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  pie$splat(_this__u8e3s4, spikes, 1.0);
  _this__u8e3s4.fillStyle = '#fff4d6';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 6.0;
  _this__u8e3s4.stroke();
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 2)
    do {
      var k = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      // Inline function 'blink.web.inked' call
      _this__u8e3s4.beginPath();
      var px = -38.0 + imul_0(k, 38);
      _this__u8e3s4.moveTo(px - 11, 34.0);
      _this__u8e3s4.lineTo(px - 11, 74.0 + spikes.k(k) * 22);
      _this__u8e3s4.quadraticCurveTo(px, 92.0 + spikes.k(k) * 24, px + 11, 74.0 + spikes.k(k) * 22);
      _this__u8e3s4.lineTo(px + 11, 34.0);
      _this__u8e3s4.fillStyle = '#fff4d6';
      _this__u8e3s4.fill();
      _this__u8e3s4.strokeStyle = '#211a38';
      _this__u8e3s4.lineWidth = 6.0;
      _this__u8e3s4.stroke();
    }
     while (inductionVariable_0 <= 2);
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = '#fff4d6';
  _this__u8e3s4.beginPath();
  pie$splat(_this__u8e3s4, spikes, 0.88);
  _this__u8e3s4.fill();
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = '#ffe0a3';
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, -8.0, 8.0, 44.0, 30.0);
  _this__u8e3s4.fill();
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = '#fff4d6';
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, -2.0, 0.0, 38.0, 25.0);
  _this__u8e3s4.fill();
  if (left < 0.9) {
    var _iterator__ex2g4s = listOf_0([-1, 1]).g();
    while (_iterator__ex2g4s.h()) {
      var side = _iterator__ex2g4s.i();
      // Inline function 'blink.web.inked' call
      _this__u8e3s4.beginPath();
      oval(_this__u8e3s4, side * 23.0, -14.0, 17.0 * (1.1 - left * 0.5));
      _this__u8e3s4.fillStyle = '#fffdf6';
      _this__u8e3s4.fill();
      _this__u8e3s4.strokeStyle = '#211a38';
      _this__u8e3s4.lineWidth = 5.0;
      _this__u8e3s4.stroke();
      // Inline function 'blink.web.fill' call
      _this__u8e3s4.fillStyle = '#211a38';
      _this__u8e3s4.beginPath();
      oval(_this__u8e3s4, side * 23.0, -13.0, 7.0);
      _this__u8e3s4.fill();
    }
  }
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, 26.0, -52.0, 13.0);
  _this__u8e3s4.fillStyle = '#f2405d';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.0;
  _this__u8e3s4.stroke();
  // Inline function 'blink.web.line' call
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 4.0;
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(29.0, -64.0);
  _this__u8e3s4.quadraticCurveTo(32.0, -82.0, 46.0, -86.0);
  _this__u8e3s4.stroke();
  _this__u8e3s4.restore();
  return Unit_instance;
}
function ghost(_this__u8e3s4, group, places, faces, part) {
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = places.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (group.lc_1.k(element.fo_1).bd_1 == null) {
      destination.f(element);
    }
  }
  var tmp$ret$3;
  $l$block: {
    // Inline function 'kotlin.collections.maxBy' call
    var iterator = destination.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var maxElem = iterator.i();
    if (!iterator.h()) {
      tmp$ret$3 = maxElem;
      break $l$block;
    }
    var it = maxElem;
    var tmp = spot_0(group, it, faces.k(it.fo_1)).wb_1;
    // Inline function 'kotlin.math.abs' call
    var x = it.go_1;
    var maxValue = tmp - Math.abs(x) * 1.0E-6;
    do {
      var e = iterator.i();
      var tmp_0 = spot_0(group, e, faces.k(e.fo_1)).wb_1;
      // Inline function 'kotlin.math.abs' call
      var x_0 = e.go_1;
      var v = tmp_0 - Math.abs(x_0) * 1.0E-6;
      if (compareTo(maxValue, v) < 0) {
        maxElem = e;
        maxValue = v;
      }
    }
     while (iterator.h());
    tmp$ret$3 = maxElem;
  }
  var behind = tmp$ret$3;
  var _destruct__k2r9zo = spot_0(group, behind, faces.k(behind.fo_1));
  var x_1 = _destruct__k2r9zo.b9();
  var y = _destruct__k2r9zo.c9();
  var r = _destruct__k2r9zo.yb();
  var tmp4 = y - r * (0.2 + 1.55 * part);
  // Inline function 'blink.web.at' call
  var scale = r / 60;
  _this__u8e3s4.save();
  _this__u8e3s4.translate(x_1, tmp4);
  if (!(scale === 1.0)) {
    _this__u8e3s4.scale(scale, scale);
  }
  _this__u8e3s4.globalAlpha = 0.86 * part;
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-58.0, 150.0);
  _this__u8e3s4.bezierCurveTo(-64.0, 20.0, -70.0, -62.0, 0.0, -64.0);
  _this__u8e3s4.bezierCurveTo(70.0, -62.0, 64.0, 20.0, 58.0, 150.0);
  var inductionVariable = 0;
  if (inductionVariable <= 3)
    do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      _this__u8e3s4.quadraticCurveTo(58.0 - imul_0(k, 29) - 8, 128.0, 58.0 - imul_0(k + 1 | 0, 29), 150.0);
    }
     while (inductionVariable <= 3);
  _this__u8e3s4.fillStyle = '#f4f1ff';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.0;
  _this__u8e3s4.stroke();
  var _iterator__ex2g4s_0 = listOf_0([-1, 1]).g();
  while (_iterator__ex2g4s_0.h()) {
    var side = _iterator__ex2g4s_0.i();
    // Inline function 'blink.web.fill' call
    _this__u8e3s4.fillStyle = '#211a38';
    _this__u8e3s4.beginPath();
    _this__u8e3s4.ellipse(side * 21.0, -16.0, 11.0, 15.0, 0.0, 0.0, 2 * 3.141592653589793);
    _this__u8e3s4.fill();
    // Inline function 'blink.web.fill' call
    _this__u8e3s4.fillStyle = '#fffdf6';
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, side * 21.0 - 3, -21.0, 4.0);
    _this__u8e3s4.fill();
    // Inline function 'blink.web.inked' call
    _this__u8e3s4.beginPath();
    _this__u8e3s4.ellipse(side * 66.0, -6.0, 15.0, 22.0, side * 0.5, 0.0, 2 * 3.141592653589793);
    _this__u8e3s4.fillStyle = '#f4f1ff';
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = 5.0;
    _this__u8e3s4.stroke();
  }
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  _this__u8e3s4.ellipse(0.0, 18.0, 17.0, 14.0, 0.0, 0.0, 2 * 3.141592653589793);
  _this__u8e3s4.fillStyle = '#5a1531';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 4.0;
  _this__u8e3s4.stroke();
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = '#ff7d92';
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, 0.0, 26.0, 10.0, 5.0);
  _this__u8e3s4.fill();
  _this__u8e3s4.restore();
}
function focus(_this__u8e3s4, x, y, r, new_0, rest, last, all, t) {
  var hurry = last && !all;
  var tmp = 0.93 + 0.6 * new_0;
  var tmp_0;
  if (hurry) {
    // Inline function 'kotlin.math.sin' call
    var x_0 = t * 30;
    tmp_0 = 0.05 * Math.sin(x_0);
  } else {
    tmp_0 = 0.0;
  }
  var q = r * (tmp + tmp_0);
  var arm = q * (0.26 + 0.74 * rest);
  var _iterator__ex2g4s = listOf_0([to('#211a38', r * 0.19), to(all ? '#ffffff' : hurry ? '#ff8a1f' : '#3df08a', r * (all || hurry ? 0.13 : 0.09))]).g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var color = _destruct__k2r9zo.b9();
    var wide = _destruct__k2r9zo.c9();
    // Inline function 'blink.web.line' call
    _this__u8e3s4.strokeStyle = color;
    _this__u8e3s4.lineWidth = wide;
    _this__u8e3s4.beginPath();
    var _iterator__ex2g4s_0 = listOf_0([-1, 1]).g();
    while (_iterator__ex2g4s_0.h()) {
      var sx = _iterator__ex2g4s_0.i();
      var _iterator__ex2g4s_1 = listOf_0([-1, 1]).g();
      while (_iterator__ex2g4s_1.h()) {
        var sy = _iterator__ex2g4s_1.i();
        _this__u8e3s4.moveTo(x + sx * q, y + sy * (q - arm));
        _this__u8e3s4.lineTo(x + sx * q, y + sy * q);
        _this__u8e3s4.lineTo(x + sx * (q - arm), y + sy * q);
      }
    }
    _this__u8e3s4.stroke();
  }
}
function sweat(_this__u8e3s4, x, y, r, t) {
  var inductionVariable = 0;
  if (inductionVariable <= 2)
    do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.mod' call
      var r_0 = (t * 1.7 + k / 3.0) % 1.0;
      var tmp;
      var tmp_0;
      if (!(r_0 === 0.0)) {
        // Inline function 'kotlin.math.sign' call
        var tmp_1 = sign(r_0);
        // Inline function 'kotlin.math.sign' call
        tmp_0 = !(tmp_1 === sign(1.0));
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = r_0 + 1.0;
      } else {
        tmp = r_0;
      }
      var far = tmp;
      var side = (k % 2 | 0) === 0 ? 1 : -1;
      var tmp2 = x + side * r * (0.75 + 0.55 * far);
      // Inline function 'kotlin.math.sin' call
      var x_0 = far * 3.141592653589793;
      var tmp4 = y - r * (0.75 + 0.35 * Math.sin(x_0));
      // Inline function 'blink.web.at' call
      var scale = r / 70 * (1 - 0.5 * far);
      _this__u8e3s4.save();
      _this__u8e3s4.translate(tmp2, tmp4);
      if (!(scale === 1.0)) {
        _this__u8e3s4.scale(scale, scale);
      }
      _this__u8e3s4.rotate(side * 0.7);
      // Inline function 'blink.web.inked' call
      _this__u8e3s4.beginPath();
      _this__u8e3s4.moveTo(0.0, -17.0);
      _this__u8e3s4.bezierCurveTo(12.0, 0.0, 11.0, 12.0, 0.0, 12.0);
      _this__u8e3s4.bezierCurveTo(-11.0, 12.0, -12.0, 0.0, 0.0, -17.0);
      _this__u8e3s4.fillStyle = '#7fd0ff';
      _this__u8e3s4.fill();
      _this__u8e3s4.strokeStyle = '#211a38';
      _this__u8e3s4.lineWidth = 4.0;
      _this__u8e3s4.stroke();
      _this__u8e3s4.restore();
    }
     while (inductionVariable <= 2);
}
function gap(_this__u8e3s4, p, wide) {
  var tmp2 = p.go_1;
  var tmp4 = p.ho_1;
  // Inline function 'blink.web.at' call
  var scale = p.io_1;
  _this__u8e3s4.save();
  _this__u8e3s4.translate(tmp2, tmp4);
  if (!(scale === 1.0)) {
    _this__u8e3s4.scale(scale, scale);
  }
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$2 = [18.0, 13.0];
  _this__u8e3s4.setLineDash(tmp$ret$2);
  // Inline function 'blink.web.line' call
  _this__u8e3s4.strokeStyle = 'rgba(33,26,56,.55)';
  _this__u8e3s4.lineWidth = 6.0;
  _this__u8e3s4.beginPath();
  _this__u8e3s4.ellipse(0.0, 2.0, wide, wide * 0.26, 0.0, 0.0, 2 * 3.141592653589793);
  _this__u8e3s4.stroke();
  // Inline function 'kotlin.emptyArray' call
  var tmp$ret$7 = [];
  _this__u8e3s4.setLineDash(tmp$ret$7);
  _this__u8e3s4.restore();
  return Unit_instance;
}
function way_0(_this__u8e3s4, from, to_0) {
  var s = from.io_1;
  var d = to_0.go_1 > from.go_1 ? 1 : -1;
  var _destruct__k2r9zo = to(from.go_1 + imul_0(d, 70) * s, from.ho_1 - 30 * s);
  var x = _destruct__k2r9zo.b9();
  var y = _destruct__k2r9zo.c9();
  var _destruct__k2r9zo_0 = to(to_0.go_1 - imul_0(d, 14) * s, to_0.ho_1 - 34 * s);
  var tx = _destruct__k2r9zo_0.b9();
  var ty = _destruct__k2r9zo_0.c9();
  var long = (tx - x) * d;
  var _iterator__ex2g4s = listOf_0([to('#211a38', 17.0), to('#ffffff', 8.0)]).g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo_1 = _iterator__ex2g4s.i();
    var color = _destruct__k2r9zo_1.b9();
    var wide = _destruct__k2r9zo_1.c9();
    if (long > 70 * s) {
      // Inline function 'blink.web.line' call
      var width = wide * s;
      _this__u8e3s4.strokeStyle = color;
      _this__u8e3s4.lineWidth = width;
      _this__u8e3s4.beginPath();
      _this__u8e3s4.moveTo(x, y);
      _this__u8e3s4.quadraticCurveTo((x + tx) / 2, y - 60 * s, tx, ty);
      _this__u8e3s4.stroke();
    }
    // Inline function 'blink.web.line' call
    var width_0 = wide * s;
    _this__u8e3s4.strokeStyle = color;
    _this__u8e3s4.lineWidth = width_0;
    _this__u8e3s4.beginPath();
    _this__u8e3s4.moveTo(tx - imul_0(d, 26) * s, ty - 27 * s);
    _this__u8e3s4.lineTo(tx, ty);
    _this__u8e3s4.lineTo(tx - imul_0(d, 34) * s, ty + 8 * s);
    _this__u8e3s4.stroke();
  }
}
function zzz(_this__u8e3s4, x, y, r, n, t) {
  var inductionVariable = 0;
  if (inductionVariable < n)
    do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = x + r * (0.6 + k * 0.3);
      var tmp_0 = y - r * (0.75 + k * 0.36);
      // Inline function 'kotlin.math.sin' call
      var x_0 = t * 3 + k;
      var tmp$ret$0 = Math.sin(x_0);
      words_0(_this__u8e3s4, 'z', tmp, tmp_0 + tmp$ret$0 * r * 0.07, r * (0.5 + k * 0.14), '#ffffff', '#211a38', 0.12);
    }
     while (inductionVariable < n);
}
function meter(_this__u8e3s4, x, y, r, part, need) {
  var _iterator__ex2g4s = listOf_0([new Triple('#211a38', r * 0.2, 1.0), new Triple('#6d648c', r * 0.11, 1.0), new Triple('#3df08a', r * 0.11, part)]).g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var color = _destruct__k2r9zo.b9();
    var wide = _destruct__k2r9zo.c9();
    var to = _destruct__k2r9zo.yb();
    // Inline function 'blink.web.line' call
    _this__u8e3s4.strokeStyle = color;
    _this__u8e3s4.lineWidth = wide;
    _this__u8e3s4.beginPath();
    _this__u8e3s4.arc(x, y, r, -3.141592653589793 / 2, -3.141592653589793 / 2 + 2 * 3.141592653589793 * to);
    _this__u8e3s4.stroke();
  }
  var inductionVariable = 0;
  if (inductionVariable < need)
    do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.let' call
      var a = -3.141592653589793 / 2 + 2 * 3.141592653589793 * k / need;
      // Inline function 'blink.web.line' call
      var width = r * 0.05;
      _this__u8e3s4.strokeStyle = '#211a38';
      _this__u8e3s4.lineWidth = width;
      _this__u8e3s4.beginPath();
      // Inline function 'kotlin.math.cos' call
      var tmp = x + Math.cos(a) * r * 0.93;
      // Inline function 'kotlin.math.sin' call
      var tmp$ret$7 = Math.sin(a);
      _this__u8e3s4.moveTo(tmp, y + tmp$ret$7 * r * 0.93);
      // Inline function 'kotlin.math.cos' call
      var tmp_0 = x + Math.cos(a) * r * 1.07;
      // Inline function 'kotlin.math.sin' call
      var tmp$ret$9 = Math.sin(a);
      _this__u8e3s4.lineTo(tmp_0, y + tmp$ret$9 * r * 1.07);
      _this__u8e3s4.stroke();
    }
     while (inductionVariable < need);
}
function pow(_this__u8e3s4, x, y, size, t) {
  if (!(0.0 <= t ? t <= 0.3 : false))
    return Unit_instance;
  var k = ease(t, 0.0, 0.2);
  var inductionVariable = 0;
  if (inductionVariable < 8)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var a = i * 3.141592653589793 / 4 + 0.3;
      var from = (26 + 46 * k) * size;
      var to_0 = from + 30 * (1 - ease(t, 0.12, 0.3)) * size;
      var _iterator__ex2g4s = listOf_0([to('#211a38', 13.0), to('#fffdf6', 6.0)]).g();
      while (_iterator__ex2g4s.h()) {
        var _destruct__k2r9zo = _iterator__ex2g4s.i();
        var color = _destruct__k2r9zo.b9();
        var wide = _destruct__k2r9zo.c9();
        // Inline function 'blink.web.line' call
        var width = wide * size;
        _this__u8e3s4.strokeStyle = color;
        _this__u8e3s4.lineWidth = width;
        _this__u8e3s4.beginPath();
        // Inline function 'kotlin.math.cos' call
        var tmp = x + Math.cos(a) * from;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$3 = Math.sin(a);
        _this__u8e3s4.moveTo(tmp, y + tmp$ret$3 * from);
        // Inline function 'kotlin.math.cos' call
        var tmp_0 = x + Math.cos(a) * to_0;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$5 = Math.sin(a);
        _this__u8e3s4.lineTo(tmp_0, y + tmp$ret$5 * to_0);
        _this__u8e3s4.stroke();
      }
    }
     while (inductionVariable < 8);
}
function finger(_this__u8e3s4, x, y, size) {
  // Inline function 'blink.web.at' call
  _this__u8e3s4.save();
  _this__u8e3s4.translate(x, y);
  if (!(size === 1.0)) {
    _this__u8e3s4.scale(size, size);
  }
  _this__u8e3s4.rotate(-0.35);
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-13.0, 12.0);
  _this__u8e3s4.bezierCurveTo(-13.0, -6.0, 13.0, -6.0, 13.0, 12.0);
  _this__u8e3s4.lineTo(13.0, 58.0);
  _this__u8e3s4.bezierCurveTo(34.0, 48.0, 62.0, 56.0, 66.0, 74.0);
  _this__u8e3s4.lineTo(62.0, 124.0);
  _this__u8e3s4.bezierCurveTo(58.0, 146.0, 4.0, 148.0, -8.0, 128.0);
  _this__u8e3s4.lineTo(-40.0, 88.0);
  _this__u8e3s4.bezierCurveTo(-46.0, 70.0, -26.0, 64.0, -13.0, 80.0);
  _this__u8e3s4.closePath();
  _this__u8e3s4.fillStyle = '#fffdf6';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 6.0;
  _this__u8e3s4.stroke();
  var inductionVariable = 0;
  if (inductionVariable <= 1)
    do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'blink.web.line' call
      _this__u8e3s4.strokeStyle = '#211a38';
      _this__u8e3s4.lineWidth = 5.0;
      _this__u8e3s4.beginPath();
      _this__u8e3s4.moveTo(30.0 + imul_0(k, 17), 62.0 + imul_0(k, 3));
      _this__u8e3s4.lineTo(30.0 + imul_0(k, 17), 82.0);
      _this__u8e3s4.stroke();
    }
     while (inductionVariable <= 1);
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  corners(_this__u8e3s4, new Float64Array([-10.0, 134.0, 64.0, 134.0, 66.0, 168.0, -12.0, 168.0]));
  _this__u8e3s4.fillStyle = '#ff3b4e';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 6.0;
  _this__u8e3s4.stroke();
  _this__u8e3s4.restore();
  return Unit_instance;
}
function key(_this__u8e3s4, p, x, y, r, hidden, behind, chosen) {
  var tmp2 = (behind ? x : p.go_1) + (hidden ? 52 * p.io_1 : 0.0);
  var tmp4 = behind ? y - r * 1.05 : p.ho_1 + 4 * p.io_1;
  // Inline function 'blink.web.at' call
  var scale = p.io_1 * (chosen ? 1.5 : 1.0);
  _this__u8e3s4.save();
  _this__u8e3s4.translate(tmp2, tmp4);
  if (!(scale === 1.0)) {
    _this__u8e3s4.scale(scale, scale);
  }
  // Inline function 'blink.web.inked' call
  var color = chosen ? '#ffd23f' : '#fffdf6';
  _this__u8e3s4.beginPath();
  box(_this__u8e3s4, -19.0, -19.0, 38.0, 38.0, 9.0);
  _this__u8e3s4.fillStyle = color;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.0;
  _this__u8e3s4.stroke();
  _this__u8e3s4.fillStyle = '#211a38';
  _this__u8e3s4.font = "30px 'Lilita One'";
  // Inline function 'org.w3c.dom.CENTER' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  _this__u8e3s4.textAlign = 'center';
  _this__u8e3s4.fillText('' + p.ko_1, 0.0, 10.0);
  _this__u8e3s4.restore();
  return Unit_instance;
}
function arrow(_this__u8e3s4, x, y, size) {
  // Inline function 'blink.web.at' call
  _this__u8e3s4.save();
  _this__u8e3s4.translate(x, y);
  if (!(size === 1.0)) {
    _this__u8e3s4.scale(size, size);
  }
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  corners(_this__u8e3s4, new Float64Array([-26.0, -40.0, 26.0, -40.0, 0.0, 0.0]));
  _this__u8e3s4.fillStyle = '#ffd23f';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 6.0;
  _this__u8e3s4.stroke();
  _this__u8e3s4.restore();
  return Unit_instance;
}
function pie$splat(_this__u8e3s4, spikes, size) {
  var inductionVariable = 0;
  if (inductionVariable <= 11)
    do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var a = imul_0(k, 2) * 3.141592653589793 / 11;
      var q = 84 * size * spikes.k(k % 11 | 0);
      // Inline function 'kotlin.math.cos' call
      var px = Math.cos(a) * q;
      // Inline function 'kotlin.math.sin' call
      var py = Math.sin(a) * q;
      if (k === 0) {
        _this__u8e3s4.moveTo(px, py);
      } else {
        var b = a - 3.141592653589793 / 11;
        // Inline function 'kotlin.math.cos' call
        var tmp = Math.cos(b) * 58 * size;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$3 = Math.sin(b);
        _this__u8e3s4.quadraticCurveTo(tmp, tmp$ret$3 * 58 * size, px, py);
      }
    }
     while (inductionVariable <= 11);
  _this__u8e3s4.closePath();
}
function figure(_this__u8e3s4, look, face, habit, lift, dark) {
  lift = lift === VOID ? look.ld_1 * 0.42 : lift;
  dark = dark === VOID ? false : dark;
  // Inline function 'org.w3c.dom.ROUND' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  _this__u8e3s4.lineJoin = 'round';
  // Inline function 'org.w3c.dom.ROUND' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  _this__u8e3s4.lineCap = 'round';
  if (!dark) {
    // Inline function 'blink.web.fill' call
    _this__u8e3s4.fillStyle = 'rgba(33,26,56,.18)';
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, 0.0, 2.0, look.nd_1 * (1.15 - 0.25 * face.fe(Dial_HOP_getInstance())), 9.0);
    _this__u8e3s4.fill();
  }
  _this__u8e3s4.save();
  _this__u8e3s4.translate(0.0, -face.fe(Dial_HOP_getInstance()) * lift);
  _this__u8e3s4.transform(1.0, 0.0, -face.fe(Dial_LEAN_getInstance()), 1.0, 0.0, 0.0);
  var s = face.fe(Dial_STRETCH_getInstance());
  _this__u8e3s4.scale(1 - s * 0.55, 1 + s);
  if (dark) {
    // Inline function 'blink.web.inked' call
    _this__u8e3s4.beginPath();
    outline(_this__u8e3s4, look, face.fe(Dial_PUFF_getInstance()));
    _this__u8e3s4.fillStyle = '#43376f';
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = 5.0;
    _this__u8e3s4.stroke();
    _this__u8e3s4.translate(0.0, -(look.ld_1 - look.md_1));
    _this__u8e3s4.rotate(face.fe(Dial_ROLL_getInstance()));
    mouth(_this__u8e3s4, look, face);
    var _iterator__ex2g4s = listOf_0([-1, 1]).g();
    while (_iterator__ex2g4s.h()) {
      var side = _iterator__ex2g4s.i();
      eye(_this__u8e3s4, look, face, side, '#43376f');
    }
    bubble(_this__u8e3s4, look, face);
    return _this__u8e3s4.restore();
  }
  feet(_this__u8e3s4, look, face);
  ears(_this__u8e3s4, look, face);
  body(_this__u8e3s4, look, face);
  shirt(_this__u8e3s4, look, face);
  arm(_this__u8e3s4, look, face, habit, -1);
  _this__u8e3s4.save();
  _this__u8e3s4.translate(0.0, -(look.ld_1 - look.md_1));
  _this__u8e3s4.rotate(face.fe(Dial_ROLL_getInstance()));
  hat(_this__u8e3s4, look, face, true);
  features(_this__u8e3s4, look, face);
  hat(_this__u8e3s4, look, face, false);
  _this__u8e3s4.restore();
  arm(_this__u8e3s4, look, face, habit, 1);
  _this__u8e3s4.restore();
}
function feet(_this__u8e3s4, look, face) {
  var up = face.fe(Dial_HOP_getInstance());
  var _iterator__ex2g4s = listOf_0([-1, 1]).g();
  while (_iterator__ex2g4s.h()) {
    var side = _iterator__ex2g4s.i();
    // Inline function 'blink.web.inked' call
    var color = look.kd_1.ne_1;
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, side * look.nd_1 * 0.45, -4.0 + up * 8, look.nd_1 * 0.36, 10.0);
    _this__u8e3s4.fillStyle = color;
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = 5.0;
    _this__u8e3s4.stroke();
  }
}
function outline(_this__u8e3s4, look, puff) {
  var b = look.nd_1;
  var r = look.md_1;
  var h = look.ld_1;
  var c = -(h - r);
  var round;
  switch (look.jd_1.v1_1) {
    case 2:
      round = 0.86;
      break;
    case 3:
      round = 0.34;
      break;
    case 4:
      round = 0.58;
      break;
    default:
      round = 0.6;
      break;
  }
  var waist;
  switch (look.jd_1.v1_1) {
    case 1:
      waist = 0.86;
      break;
    case 4:
      waist = 1.12;
      break;
    default:
      waist = 1.0;
      break;
  }
  var jowl = r * (1 + 0.16 * puff);
  _this__u8e3s4.moveTo(-b * 0.8, 0.0);
  _this__u8e3s4.bezierCurveTo(-b * 1.12, 0.0, -b * 1.1, -h * 0.12, -b * waist, -h * 0.26);
  _this__u8e3s4.bezierCurveTo(-b * waist * 0.96, -h * 0.4, -jowl * 1.04, c + r * 0.75, -jowl, c + r * 0.1);
  _this__u8e3s4.bezierCurveTo(-r, c - r * 0.62, -r * round, -h, 0.0, -h);
  _this__u8e3s4.bezierCurveTo(r * round, -h, r, c - r * 0.62, jowl, c + r * 0.1);
  _this__u8e3s4.bezierCurveTo(jowl * 1.04, c + r * 0.75, b * waist * 0.96, -h * 0.4, b * waist, -h * 0.26);
  _this__u8e3s4.bezierCurveTo(b * 1.1, -h * 0.12, b * 1.12, 0.0, b * 0.8, 0.0);
  _this__u8e3s4.closePath();
}
function body(_this__u8e3s4, look, face) {
  // Inline function 'blink.web.inked' call
  var color = look.kd_1.me_1;
  _this__u8e3s4.beginPath();
  outline(_this__u8e3s4, look, face.fe(Dial_PUFF_getInstance()));
  _this__u8e3s4.fillStyle = color;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.0;
  _this__u8e3s4.stroke();
  return Unit_instance;
}
function shirt(_this__u8e3s4, look, face) {
  var h = look.ld_1;
  var r = look.md_1;
  _this__u8e3s4.save();
  _this__u8e3s4.beginPath();
  outline(_this__u8e3s4, look, face.fe(Dial_PUFF_getInstance()));
  _this__u8e3s4.clip();
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = 'rgba(33,26,56,.10)';
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(r * 0.55, -h);
  _this__u8e3s4.bezierCurveTo(r * 0.98, -h * 0.75, r * 0.6, -h * 0.4, look.nd_1 * 0.55, 0.0);
  _this__u8e3s4.lineTo(look.nd_1 * 2, 0.0);
  _this__u8e3s4.lineTo(look.nd_1 * 2, -h);
  _this__u8e3s4.closePath();
  _this__u8e3s4.fill();
  var tmp0_safe_receiver = look.td_1;
  var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.re_1;
  if (tmp1_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    var neck = -(h - r * 2.02);
    var turn = face.fe(Dial_YAW_getInstance()) * r * 0.1;
    // Inline function 'blink.web.fill' call
    _this__u8e3s4.fillStyle = tmp1_safe_receiver;
    _this__u8e3s4.beginPath();
    _this__u8e3s4.moveTo(-look.nd_1 * 2, neck - 8);
    _this__u8e3s4.quadraticCurveTo(turn, neck + 22, look.nd_1 * 2, neck - 8);
    _this__u8e3s4.lineTo(look.nd_1 * 2, 10.0);
    _this__u8e3s4.lineTo(-look.nd_1 * 2, 10.0);
    _this__u8e3s4.closePath();
    _this__u8e3s4.fill();
    // Inline function 'blink.web.line' call
    _this__u8e3s4.strokeStyle = '#fffdf6';
    _this__u8e3s4.lineWidth = 7.0;
    _this__u8e3s4.beginPath();
    _this__u8e3s4.moveTo(-look.nd_1 * 2, neck - 5);
    _this__u8e3s4.quadraticCurveTo(turn, neck + 25, look.nd_1 * 2, neck - 5);
    _this__u8e3s4.stroke();
    // Inline function 'blink.web.line' call
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = 4.0;
    _this__u8e3s4.beginPath();
    _this__u8e3s4.moveTo(-look.nd_1 * 2, neck - 10);
    _this__u8e3s4.quadraticCurveTo(turn, neck + 20, look.nd_1 * 2, neck - 10);
    _this__u8e3s4.stroke();
    // Inline function 'blink.web.fill' call
    _this__u8e3s4.fillStyle = 'rgba(33,26,56,.12)';
    _this__u8e3s4.beginPath();
    _this__u8e3s4.rect(look.nd_1 * 0.5, neck + 10, look.nd_1 * 2, h);
    _this__u8e3s4.fill();
    if (look.ud_1 > 0 && -neck > 44) {
      _this__u8e3s4.fillStyle = '#fffdf6';
      // Inline function 'kotlin.math.min' call
      var a = -neck * 0.55;
      _this__u8e3s4.font = '' + Math.min(a, 46.0) + "px 'Lilita One'";
      // Inline function 'org.w3c.dom.CENTER' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      _this__u8e3s4.textAlign = 'center';
      var tmp = look.ud_1.toString();
      var tmp_0 = turn * 1.5;
      // Inline function 'kotlin.math.min' call
      var a_0 = -neck * 0.72;
      var tmp$ret$16 = Math.min(a_0, 66.0);
      _this__u8e3s4.fillText(tmp, tmp_0, neck + tmp$ret$16);
    }
  }
  _this__u8e3s4.restore();
  // Inline function 'blink.web.line' call
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.0;
  _this__u8e3s4.beginPath();
  outline(_this__u8e3s4, look, face.fe(Dial_PUFF_getInstance()));
  _this__u8e3s4.stroke();
}
function Spot(look, face, across, up) {
  this.lo_1 = across + face.fe(Dial_YAW_getInstance()) * 0.72;
  this.mo_1 = up + face.fe(Dial_PITCH_getInstance()) * 0.42;
  var tmp = this;
  // Inline function 'kotlin.math.sin' call
  var x = this.lo_1;
  var tmp$ret$0 = Math.sin(x);
  var tmp_0 = look.md_1 * tmp$ret$0;
  // Inline function 'kotlin.math.cos' call
  var x_0 = this.mo_1;
  tmp.no_1 = tmp_0 * Math.cos(x_0);
  var tmp_1 = this;
  var tmp_2 = -look.md_1;
  // Inline function 'kotlin.math.sin' call
  var x_1 = this.mo_1;
  tmp_1.oo_1 = tmp_2 * Math.sin(x_1) * 0.96;
  var tmp_3 = this;
  // Inline function 'kotlin.math.cos' call
  var x_2 = this.lo_1;
  // Inline function 'kotlin.math.max' call
  var b = Math.cos(x_2);
  tmp_3.po_1 = Math.max(0.28, b);
}
function features(_this__u8e3s4, look, face) {
  var r = look.md_1;
  // Inline function 'kotlin.math.max' call
  var b = face.fe(Dial_SMILE_getInstance());
  var warm = 0.25 + 0.5 * Math.max(0.0, b) + 0.3 * face.fe(Dial_PUFF_getInstance());
  var _iterator__ex2g4s = listOf_0([-1, 1]).g();
  while (_iterator__ex2g4s.h()) {
    var side = _iterator__ex2g4s.i();
    var at = new Spot(look, face, side * 0.72, -0.22);
    // Inline function 'blink.web.fill' call
    _this__u8e3s4.fillStyle = 'rgba(255,90,110,' + warm * 0.42 + ')';
    _this__u8e3s4.beginPath();
    _this__u8e3s4.ellipse(at.no_1, at.oo_1, r * 0.2 * at.po_1 + 1, r * 0.14, 0.0, 0.0, 2 * 3.141592653589793);
    _this__u8e3s4.fill();
  }
  mouth(_this__u8e3s4, look, face);
  var sides = face.fe(Dial_YAW_getInstance()) > 0 ? listOf_0([1, -1]) : listOf_0([-1, 1]);
  var _iterator__ex2g4s_0 = sides.g();
  while (_iterator__ex2g4s_0.h()) {
    var side_0 = _iterator__ex2g4s_0.i();
    eye(_this__u8e3s4, look, face, side_0);
  }
  tears(_this__u8e3s4, look, face);
  if (look.wd_1) {
    glasses(_this__u8e3s4, look, face);
  }
  var tmp0_subject = look.xd_1;
  switch (tmp0_subject == null ? -1 : tmp0_subject.v1_1) {
    case 2:
      return bag(_this__u8e3s4, look, face, sides);
    case 1:
      joke(_this__u8e3s4, look, face);
      break;
    case 0:
      moustache(_this__u8e3s4, look, face);
      break;
    case -1:
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  if (!equals(look.xd_1, Disguise_GLASSES_getInstance())) {
    nose(_this__u8e3s4, look, face);
  }
  if (!equals(look.xd_1, Disguise_GLASSES_getInstance())) {
    var _iterator__ex2g4s_1 = sides.g();
    while (_iterator__ex2g4s_1.h()) {
      var side_1 = _iterator__ex2g4s_1.i();
      brow(_this__u8e3s4, look, face, side_1);
    }
  }
  bubble(_this__u8e3s4, look, face);
}
function eye(_this__u8e3s4, look, face, side, skin) {
  skin = skin === VOID ? look.kd_1.ne_1 : skin;
  var at = new Spot(look, face, side * look.pd_1, 0.2);
  var e = look.od_1 * (1 + 0.22 * face.fe(Dial_POP_getInstance()) + 0.05 * face.fe(Dial_BROW_getInstance()));
  var lid = coerceIn(face.fe(side < 0 ? Dial_LID_L_getInstance() : Dial_LID_R_getInstance()), 0.0, 1.0);
  _this__u8e3s4.save();
  _this__u8e3s4.translate(at.no_1, at.oo_1);
  _this__u8e3s4.scale(at.po_1 * 0.94, 1.0);
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, 0.0, 0.0, e, e * 1.06);
  _this__u8e3s4.fillStyle = '#fffdf6';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.0;
  _this__u8e3s4.stroke();
  _this__u8e3s4.save();
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, 0.0, 0.0, e, e * 1.06);
  _this__u8e3s4.clip();
  var px = coerceIn(face.fe(Dial_LOOK_X_getInstance()) * 0.5 - side * face.fe(Dial_CROSS_getInstance()) * 0.5, -0.62, 0.62) * e;
  var py = -face.fe(Dial_LOOK_Y_getInstance()) * e * 0.52;
  var pupil = e * (0.46 - 0.16 * face.fe(Dial_POP_getInstance()));
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = '#211a38';
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, px, py, pupil);
  _this__u8e3s4.fill();
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = '#fffdf6';
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, px - pupil * 0.35, py - pupil * 0.4, pupil * 0.3);
  _this__u8e3s4.fill();
  if (lid > 0.02) {
    var y = -e * 1.1 + e * 2.05 * lid;
    var sag = e * (0.38 - 0.1 * lid);
    // Inline function 'blink.web.fill' call
    _this__u8e3s4.fillStyle = skin;
    _this__u8e3s4.beginPath();
    _this__u8e3s4.moveTo(-e * 1.2, -e * 1.3);
    _this__u8e3s4.lineTo(e * 1.2, -e * 1.3);
    _this__u8e3s4.lineTo(e * 1.2, y - sag * 0.4);
    _this__u8e3s4.quadraticCurveTo(0.0, y + sag, -e * 1.2, y - sag * 0.4);
    _this__u8e3s4.closePath();
    _this__u8e3s4.fill();
    // Inline function 'blink.web.line' call
    var width = 5.0 + 1;
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = width;
    _this__u8e3s4.beginPath();
    _this__u8e3s4.moveTo(e * 1.2, y - sag * 0.4);
    _this__u8e3s4.quadraticCurveTo(0.0, y + sag, -e * 1.2, y - sag * 0.4);
    _this__u8e3s4.stroke();
  }
  var tmp0 = face.fe(Dial_SQUINT_getInstance());
  // Inline function 'kotlin.math.max' call
  var b = face.fe(Dial_SMILE_getInstance()) - 0.3;
  // Inline function 'kotlin.math.max' call
  var b_0 = 0.42 * Math.max(0.0, b) * (1 - lid);
  var low = Math.max(tmp0, b_0);
  if (low > 0.05) {
    var y_0 = e * 1.15 - e * 0.95 * low;
    // Inline function 'blink.web.fill' call
    _this__u8e3s4.fillStyle = skin;
    _this__u8e3s4.beginPath();
    _this__u8e3s4.moveTo(-e * 1.2, e * 1.3);
    _this__u8e3s4.lineTo(e * 1.2, e * 1.3);
    _this__u8e3s4.lineTo(e * 1.2, y_0 + e * 0.2);
    _this__u8e3s4.quadraticCurveTo(0.0, y_0 - e * 0.35, -e * 1.2, y_0 + e * 0.2);
    _this__u8e3s4.closePath();
    _this__u8e3s4.fill();
    // Inline function 'blink.web.line' call
    var width_0 = face.fe(Dial_SQUINT_getInstance()) > 0.3 ? 5.0 - 1 : 2.5;
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = width_0;
    _this__u8e3s4.beginPath();
    _this__u8e3s4.moveTo(e * 1.2, y_0 + e * 0.2);
    _this__u8e3s4.quadraticCurveTo(0.0, y_0 - e * 0.35, -e * 1.2, y_0 + e * 0.2);
    _this__u8e3s4.stroke();
  }
  _this__u8e3s4.restore();
  // Inline function 'blink.web.line' call
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.0;
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, 0.0, 0.0, e, e * 1.06);
  _this__u8e3s4.stroke();
  if (lid > 0.85) {
    var inductionVariable = -1;
    if (inductionVariable <= 1)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'blink.web.line' call
        var width_1 = 5.0 - 1;
        _this__u8e3s4.strokeStyle = '#211a38';
        _this__u8e3s4.lineWidth = width_1;
        _this__u8e3s4.beginPath();
        var a = 3.141592653589793 / 2 + k * 0.5;
        // Inline function 'kotlin.math.cos' call
        var tmp = Math.cos(a) * e * 0.98;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$21 = Math.sin(a);
        _this__u8e3s4.moveTo(tmp, tmp$ret$21 * e * 1.02);
        // Inline function 'kotlin.math.cos' call
        var tmp_0 = Math.cos(a) * e * 1.3;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$23 = Math.sin(a);
        _this__u8e3s4.lineTo(tmp_0, tmp$ret$23 * e * 1.34);
        _this__u8e3s4.stroke();
      }
       while (inductionVariable <= 1);
  }
  _this__u8e3s4.restore();
}
function brow(_this__u8e3s4, look, face, side) {
  var at = new Spot(look, face, side * look.pd_1, 0.2);
  var e = look.od_1;
  _this__u8e3s4.save();
  _this__u8e3s4.translate(at.no_1, at.oo_1 - e * (1.42 + 0.42 * face.fe(Dial_BROW_getInstance())));
  _this__u8e3s4.scale(at.po_1, 1.0);
  _this__u8e3s4.rotate(side * (face.fe(Dial_WORRY_getInstance()) * 0.5 - 0.06));
  // Inline function 'blink.web.line' call
  var width = 5.0 * 1.7;
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = width;
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-e * 0.5, 2.0);
  _this__u8e3s4.quadraticCurveTo(0.0, -e * 0.2, e * 0.5, 2.0);
  _this__u8e3s4.stroke();
  _this__u8e3s4.restore();
}
function nose(_this__u8e3s4, look, face) {
  var r = look.md_1;
  var at = new Spot(look, face, 0.0, -0.1);
  _this__u8e3s4.save();
  _this__u8e3s4.translate(at.no_1 * 1.22, at.oo_1 - face.fe(Dial_PITCH_getInstance()) * r * 0.06);
  // Inline function 'kotlin.math.max' call
  var b = at.po_1;
  var flat = Math.max(0.72, b);
  switch (look.qd_1.v1_1) {
    case 0:
      // Inline function 'blink.web.inked' call

      var color = look.kd_1.ne_1;
      _this__u8e3s4.beginPath();
      oval(_this__u8e3s4, 0.0, 0.0, r * 0.23 * flat, r * 0.19);
      _this__u8e3s4.fillStyle = color;
      _this__u8e3s4.fill();
      _this__u8e3s4.strokeStyle = '#211a38';
      _this__u8e3s4.lineWidth = 5.0;
      _this__u8e3s4.stroke();
      // Inline function 'blink.web.fill' call

      _this__u8e3s4.fillStyle = 'rgba(255,255,255,.45)';
      _this__u8e3s4.beginPath();
      oval(_this__u8e3s4, -r * 0.08, -r * 0.07, r * 0.05);
      _this__u8e3s4.fill();
      break;
    case 1:
      // Inline function 'blink.web.inked' call

      var color_0 = look.kd_1.ne_1;
      _this__u8e3s4.beginPath();
      oval(_this__u8e3s4, 0.0, 0.0, r * 0.3 * flat, r * 0.2);
      _this__u8e3s4.fillStyle = color_0;
      _this__u8e3s4.fill();
      _this__u8e3s4.strokeStyle = '#211a38';
      _this__u8e3s4.lineWidth = 5.0;
      _this__u8e3s4.stroke();
      var _iterator__ex2g4s = listOf_0([-1, 1]).g();
      while (_iterator__ex2g4s.h()) {
        var side = _iterator__ex2g4s.i();
        // Inline function 'blink.web.fill' call
        _this__u8e3s4.fillStyle = '#211a38';
        _this__u8e3s4.beginPath();
        oval(_this__u8e3s4, side * r * 0.1 * flat, 0.0, r * 0.045, r * 0.07);
        _this__u8e3s4.fill();
      }

      break;
    case 2:
      // Inline function 'blink.web.inked' call

      var color_1 = look.kd_1.ne_1;
      _this__u8e3s4.beginPath();
      _this__u8e3s4.moveTo(-r * 0.09, -r * 0.2);
      _this__u8e3s4.bezierCurveTo(-r * 0.3, r * 0.2, -r * 0.2, r * 0.36, 0.0, r * 0.36);
      _this__u8e3s4.bezierCurveTo(r * 0.2, r * 0.36, r * 0.3, r * 0.2, r * 0.09, -r * 0.2);
      _this__u8e3s4.closePath();
      _this__u8e3s4.fillStyle = color_1;
      _this__u8e3s4.fill();
      _this__u8e3s4.strokeStyle = '#211a38';
      _this__u8e3s4.lineWidth = 5.0;
      _this__u8e3s4.stroke();
      break;
    case 3:
      // Inline function 'blink.web.fill' call

      _this__u8e3s4.fillStyle = '#211a38';
      _this__u8e3s4.beginPath();
      oval(_this__u8e3s4, 0.0, 0.0, r * 0.085, r * 0.065);
      _this__u8e3s4.fill();
      break;
    case 4:
      // Inline function 'blink.web.inked' call

      _this__u8e3s4.beginPath();
      _this__u8e3s4.moveTo(-r * 0.2 * flat, -r * 0.1);
      _this__u8e3s4.quadraticCurveTo(0.0, -r * 0.2, r * 0.2 * flat, -r * 0.1);
      _this__u8e3s4.quadraticCurveTo(r * 0.08, r * 0.2, 0.0, r * 0.24);
      _this__u8e3s4.quadraticCurveTo(-r * 0.08, r * 0.2, -r * 0.2 * flat, -r * 0.1);
      _this__u8e3s4.fillStyle = '#ffb02e';
      _this__u8e3s4.fill();
      _this__u8e3s4.strokeStyle = '#211a38';
      _this__u8e3s4.lineWidth = 5.0;
      _this__u8e3s4.stroke();
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  _this__u8e3s4.restore();
}
function bag(_this__u8e3s4, look, face, sides) {
  var r = look.md_1;
  var turn = (new Spot(look, face, 0.0, 0.0)).no_1 * 0.8;
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-r * 1.12, -r * 1.3);
  _this__u8e3s4.lineTo(r * 1.12, -r * 1.3);
  _this__u8e3s4.lineTo(r * 1.24, r * 0.92);
  var inductionVariable = 1;
  if (inductionVariable <= 8)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      _this__u8e3s4.lineTo(r * (1.24 - i * 0.31), r * ((i % 2 | 0) === 0 ? 0.92 : 1.06));
    }
     while (inductionVariable <= 8);
  _this__u8e3s4.closePath();
  _this__u8e3s4.fillStyle = '#d8a86e';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.0;
  _this__u8e3s4.stroke();
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = 'rgba(33,26,56,.12)';
  _this__u8e3s4.beginPath();
  corners(_this__u8e3s4, new Float64Array([r * 0.62, -r * 1.3, r * 1.12, -r * 1.3, r * 1.24, r * 0.92, r * 0.72, r * 0.98]));
  _this__u8e3s4.fill();
  // Inline function 'blink.web.line' call
  _this__u8e3s4.strokeStyle = 'rgba(33,26,56,.3)';
  _this__u8e3s4.lineWidth = 3.0;
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-r * 0.7, -r * 1.28);
  _this__u8e3s4.lineTo(-r * 0.62, -r * 0.9);
  _this__u8e3s4.moveTo(r * 0.6, -r * 1.28);
  _this__u8e3s4.lineTo(r * 0.66, r * 0.95);
  _this__u8e3s4.stroke();
  var _iterator__ex2g4s = sides.g();
  while (_iterator__ex2g4s.h()) {
    var side = _iterator__ex2g4s.i();
    var at = new Spot(look, face, side * look.pd_1, 0.2);
    // Inline function 'blink.web.inked' call
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, at.no_1, at.oo_1, look.od_1 * 1.16 * at.po_1, look.od_1 * 1.2);
    _this__u8e3s4.fillStyle = '#3a2418';
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = 5.0;
    _this__u8e3s4.stroke();
    eye(_this__u8e3s4, look, face, side);
  }
  // Inline function 'org.w3c.dom.ROUND' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  _this__u8e3s4.lineCap = 'round';
  // Inline function 'blink.web.line' call
  var width = r * 0.09;
  _this__u8e3s4.strokeStyle = '#e5344a';
  _this__u8e3s4.lineWidth = width;
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(turn - r * 0.5, r * 0.34);
  _this__u8e3s4.quadraticCurveTo(turn, r * 0.86, turn + r * 0.5, r * 0.3);
  _this__u8e3s4.moveTo(turn - r * 0.56, r * 0.42);
  _this__u8e3s4.lineTo(turn - r * 0.42, r * 0.28);
  _this__u8e3s4.moveTo(turn + r * 0.43, r * 0.24);
  _this__u8e3s4.lineTo(turn + r * 0.58, r * 0.38);
  _this__u8e3s4.stroke();
}
function joke(_this__u8e3s4, look, face) {
  var r = look.md_1;
  var left = new Spot(look, face, -look.pd_1, 0.2);
  var right = new Spot(look, face, look.pd_1, 0.2);
  var e = look.od_1 * 1.3;
  // Inline function 'blink.web.line' call
  var width = 5.0 * 2;
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = width;
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(left.no_1, left.oo_1 - e * 0.2);
  _this__u8e3s4.lineTo(right.no_1, right.oo_1 - e * 0.2);
  _this__u8e3s4.stroke();
  var _iterator__ex2g4s = listOf_0([left, right]).g();
  while (_iterator__ex2g4s.h()) {
    var at = _iterator__ex2g4s.i();
    // Inline function 'blink.web.line' call
    var width_0 = 5.0 * 1.5;
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = width_0;
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, at.no_1, at.oo_1, e * at.po_1, e);
    _this__u8e3s4.stroke();
    // Inline function 'blink.web.inked' call
    _this__u8e3s4.beginPath();
    box(_this__u8e3s4, at.no_1 - e * at.po_1 * 0.95, at.oo_1 - e * 1.7, e * at.po_1 * 1.9, e * 0.42, e * 0.2);
    _this__u8e3s4.fillStyle = '#3a2418';
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = 3.0;
    _this__u8e3s4.stroke();
  }
  moustache(_this__u8e3s4, look, face);
  var at_0 = new Spot(look, face, 0.0, -0.08);
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  _this__u8e3s4.ellipse(at_0.no_1 * 1.2, at_0.oo_1, r * 0.2, r * 0.3, 0.0, 0.0, 2 * 3.141592653589793);
  _this__u8e3s4.fillStyle = '#ffb59a';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.0;
  _this__u8e3s4.stroke();
}
function moustache(_this__u8e3s4, look, face) {
  var r = look.md_1;
  var at = new Spot(look, face, 0.0, -0.34);
  _this__u8e3s4.save();
  _this__u8e3s4.translate(at.no_1 * 1.15, at.oo_1);
  _this__u8e3s4.rotate(0.09);
  _this__u8e3s4.scale(at.po_1, 1.0);
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(0.0, -r * 0.1);
  var _iterator__ex2g4s = listOf_0([1, -1]).g();
  while (_iterator__ex2g4s.h()) {
    var side = _iterator__ex2g4s.i();
    if (side < 0) {
      _this__u8e3s4.moveTo(0.0, -r * 0.1);
    }
    _this__u8e3s4.bezierCurveTo(side * r * 0.3, -r * 0.24, side * r * 0.52, r * 0.02, side * r * 0.74, -r * 0.2);
    _this__u8e3s4.bezierCurveTo(side * r * 0.72, r * 0.2, side * r * 0.3, r * 0.26, 0.0, r * 0.08);
  }
  _this__u8e3s4.closePath();
  _this__u8e3s4.fillStyle = '#3a2418';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.0;
  _this__u8e3s4.stroke();
  _this__u8e3s4.restore();
}
function chin(look) {
  return -(0.36 + 0.55 * look.od_1 / look.md_1);
}
function mouth(_this__u8e3s4, look, face) {
  var r = look.md_1;
  var at = new Spot(look, face, 0.0, chin(look));
  var w = r * (0.12 + 0.56 * coerceIn(face.fe(Dial_WIDTH_getInstance()), 0.0, 1.1)) * at.po_1;
  var open = r * 0.72 * coerceIn(face.fe(Dial_OPEN_getInstance()), 0.0, 1.1);
  var smile = face.fe(Dial_SMILE_getInstance());
  var up = smile * r * 0.26 * (0.4 + face.fe(Dial_WIDTH_getInstance()));
  var tilt = face.fe(Dial_SKEW_getInstance()) * r * 0.12;
  var wave = face.fe(Dial_WAVE_getInstance()) * r * 0.05;
  _this__u8e3s4.save();
  _this__u8e3s4.translate(at.no_1 * 1.05, at.oo_1);
  if (open < r * 0.05 && face.fe(Dial_TEETH_getInstance()) < 0.5) {
    // Inline function 'blink.web.line' call
    var width = 5.0 + 0.5;
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = width;
    _this__u8e3s4.beginPath();
    mouth$upper(_this__u8e3s4, w, up, tilt, wave);
    _this__u8e3s4.stroke();
  } else {
    // Inline function 'kotlin.math.max' call
    var b = r * 0.1;
    var deep = Math.max(open, b);
    // Inline function 'blink.web.fill' call
    _this__u8e3s4.fillStyle = '#5a1531';
    _this__u8e3s4.beginPath();
    mouth$lips(_this__u8e3s4, w, up, deep, tilt, wave);
    _this__u8e3s4.fill();
    _this__u8e3s4.save();
    _this__u8e3s4.beginPath();
    mouth$lips(_this__u8e3s4, w, up, deep, tilt, wave);
    _this__u8e3s4.clip();
    // Inline function 'blink.web.fill' call
    _this__u8e3s4.fillStyle = '#ff7d92';
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, 0.0, up * 0.5 + deep * 1.05, w * 0.6, deep * 0.42);
    _this__u8e3s4.fill();
    if (face.fe(Dial_TEETH_getInstance()) > 0.05) {
      var tmp0 = deep * 0.62;
      // Inline function 'kotlin.math.min' call
      var b_0 = r * 0.17;
      var t = Math.min(tmp0, b_0) * face.fe(Dial_TEETH_getInstance());
      // Inline function 'blink.web.fill' call
      _this__u8e3s4.fillStyle = '#fffdf6';
      _this__u8e3s4.beginPath();
      _this__u8e3s4.moveTo(-w, -up + tilt - 9);
      _this__u8e3s4.lineTo(w, -up - tilt - 9);
      _this__u8e3s4.lineTo(w, -up - tilt + t * 0.8);
      _this__u8e3s4.quadraticCurveTo(0.0, up * 0.55 + t * 1.2, -w, -up + tilt + t * 0.8);
      _this__u8e3s4.closePath();
      _this__u8e3s4.fill();
      // Inline function 'blink.web.line' call
      _this__u8e3s4.strokeStyle = '#211a38';
      _this__u8e3s4.lineWidth = 2.5;
      _this__u8e3s4.beginPath();
      _this__u8e3s4.moveTo(w, -up - tilt + t * 0.8);
      _this__u8e3s4.quadraticCurveTo(0.0, up * 0.55 + t * 1.2, -w, -up + tilt + t * 0.8);
      _this__u8e3s4.stroke();
      if (look.vd_1.equals(Teeth_MANY_getInstance())) {
        var _iterator__ex2g4s = listOf_0([-0.42, -0.14, 0.14, 0.42]).g();
        while (_iterator__ex2g4s.h()) {
          var x = _iterator__ex2g4s.i();
          // Inline function 'blink.web.line' call
          _this__u8e3s4.strokeStyle = '#211a38';
          _this__u8e3s4.lineWidth = 2.5;
          _this__u8e3s4.beginPath();
          _this__u8e3s4.moveTo(x * w * 2 * 0.8, -up - 12);
          _this__u8e3s4.lineTo(x * w * 2 * 0.8, up * 0.55 + t);
          _this__u8e3s4.stroke();
        }
      }
      if (look.vd_1.equals(Teeth_FANGS_getInstance())) {
        var _iterator__ex2g4s_0 = listOf_0([-1, 1]).g();
        while (_iterator__ex2g4s_0.h()) {
          var side = _iterator__ex2g4s_0.i();
          // Inline function 'blink.web.inked' call
          _this__u8e3s4.beginPath();
          corners(_this__u8e3s4, new Float64Array([side * w * 0.62 - r * 0.07, -up * 0.2 + t * 0.4, side * w * 0.62 + r * 0.07, -up * 0.2 + t * 0.4, side * w * 0.62, t + r * 0.16]));
          _this__u8e3s4.fillStyle = '#fffdf6';
          _this__u8e3s4.fill();
          _this__u8e3s4.strokeStyle = '#211a38';
          _this__u8e3s4.lineWidth = 3.0;
          _this__u8e3s4.stroke();
        }
      }
      if (look.vd_1.equals(Teeth_GAP_getInstance())) {
        // Inline function 'blink.web.fill' call
        _this__u8e3s4.fillStyle = '#5a1531';
        _this__u8e3s4.beginPath();
        _this__u8e3s4.rect(w * 0.08, -up - 12, w * 0.24, up * 2 + t * 2 + 14);
        _this__u8e3s4.fill();
      }
    }
    _this__u8e3s4.restore();
    // Inline function 'blink.web.line' call
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = 5.0;
    _this__u8e3s4.beginPath();
    mouth$lips(_this__u8e3s4, w, up, deep, tilt, wave);
    _this__u8e3s4.stroke();
  }
  if (look.vd_1.equals(Teeth_BUCK_getInstance())) {
    var _iterator__ex2g4s_1 = listOf_0([0, 1]).g();
    while (_iterator__ex2g4s_1.h()) {
      var side_0 = _iterator__ex2g4s_1.i();
      // Inline function 'blink.web.inked' call
      _this__u8e3s4.beginPath();
      box(_this__u8e3s4, -r * 0.115 + side_0 * r * 0.115, up * 0.2 - 1, r * 0.115, r * 0.17, 3.0);
      _this__u8e3s4.fillStyle = '#fffdf6';
      _this__u8e3s4.fill();
      _this__u8e3s4.strokeStyle = '#211a38';
      _this__u8e3s4.lineWidth = 3.5;
      _this__u8e3s4.stroke();
    }
  }
  var out = face.fe(Dial_TONGUE_getInstance());
  if (out > 0.4) {
    var l = r * 0.6 * out;
    var y = up * 0.4 + open * 0.55;
    // Inline function 'blink.web.inked' call
    var width_0 = 5.0 - 0.5;
    _this__u8e3s4.beginPath();
    _this__u8e3s4.moveTo(-w * 0.42, y);
    _this__u8e3s4.bezierCurveTo(-w * 0.55, y + l * 1.2, w * 0.7, y + l * 1.2, w * 0.42, y);
    _this__u8e3s4.closePath();
    _this__u8e3s4.fillStyle = '#ff7d92';
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = width_0;
    _this__u8e3s4.stroke();
    // Inline function 'blink.web.line' call
    _this__u8e3s4.strokeStyle = 'rgba(90,21,49,.55)';
    _this__u8e3s4.lineWidth = 3.0;
    _this__u8e3s4.beginPath();
    _this__u8e3s4.moveTo(0.0, y + 2);
    _this__u8e3s4.quadraticCurveTo(w * 0.04, y + l * 0.4, w * 0.05, y + l * 0.6);
    _this__u8e3s4.stroke();
  }
  _this__u8e3s4.restore();
}
function tears(_this__u8e3s4, look, face) {
  var k = face.fe(Dial_TEARS_getInstance());
  if (k < 0.05)
    return Unit_instance;
  var r = look.md_1;
  var _iterator__ex2g4s = listOf_0([-1, 1]).g();
  while (_iterator__ex2g4s.h()) {
    var side = _iterator__ex2g4s.i();
    var at = new Spot(look, face, side * look.pd_1, 0.2);
    // Inline function 'blink.web.inked' call
    var width = 5.0 - 1;
    _this__u8e3s4.beginPath();
    var x = at.no_1 + side * r * 0.12;
    var w = r * 0.13 * k;
    _this__u8e3s4.moveTo(x - w, at.oo_1 + look.od_1 * 0.5);
    _this__u8e3s4.bezierCurveTo(x - w, at.oo_1 + r * 0.5, x - w + side * r * 0.2, at.oo_1 + r * 0.8, x - w * 1.6 + side * r * 0.22, at.oo_1 + r * 1.15 * k);
    _this__u8e3s4.quadraticCurveTo(x + side * r * 0.22, at.oo_1 + r * 1.35 * k, x + w * 1.6 + side * r * 0.22, at.oo_1 + r * 1.15 * k);
    _this__u8e3s4.bezierCurveTo(x + w + side * r * 0.2, at.oo_1 + r * 0.8, x + w, at.oo_1 + r * 0.5, x + w, at.oo_1 + look.od_1 * 0.5);
    _this__u8e3s4.closePath();
    _this__u8e3s4.fillStyle = '#7fd0ff';
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = width;
    _this__u8e3s4.stroke();
    var inductionVariable = 0;
    if (inductionVariable <= 1)
      do {
        var n = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'blink.web.inked' call
        var width_0 = 5.0 - 2;
        _this__u8e3s4.beginPath();
        oval(_this__u8e3s4, side * r * (1.05 + 0.28 * n + 0.25 * face.fe(Dial_OPEN_getInstance())), at.oo_1 - r * (0.1 + 0.35 * n), r * 0.08 * k, r * 0.11 * k);
        _this__u8e3s4.fillStyle = '#7fd0ff';
        _this__u8e3s4.fill();
        _this__u8e3s4.strokeStyle = '#211a38';
        _this__u8e3s4.lineWidth = width_0;
        _this__u8e3s4.stroke();
      }
       while (inductionVariable <= 1);
  }
}
function bubble(_this__u8e3s4, look, face) {
  var k = face.fe(Dial_BUBBLE_getInstance());
  if (k < 0.04)
    return Unit_instance;
  var r = look.md_1;
  var at = new Spot(look, face, 0.0, chin(look));
  var b = r * 0.95 * k;
  var y = at.oo_1 - b * 0.45;
  // Inline function 'blink.web.inked' call
  var color = 'rgba(255,120,176,.93)';
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, at.no_1 * 1.1, y, b);
  _this__u8e3s4.fillStyle = color;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.0;
  _this__u8e3s4.stroke();
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = 'rgba(255,255,255,.75)';
  _this__u8e3s4.beginPath();
  _this__u8e3s4.ellipse(at.no_1 * 1.1 - b * 0.4, y - b * 0.42, b * 0.2, b * 0.12, -0.7, 0.0, 2 * 3.141592653589793);
  _this__u8e3s4.fill();
}
function glasses(_this__u8e3s4, look, face) {
  var _iterator__ex2g4s = listOf_0([-1, 1]).g();
  while (_iterator__ex2g4s.h()) {
    var side = _iterator__ex2g4s.i();
    var at = new Spot(look, face, side * look.pd_1, 0.2);
    var e = look.od_1 * 1.24;
    _this__u8e3s4.save();
    _this__u8e3s4.translate(at.no_1, at.oo_1);
    _this__u8e3s4.scale(at.po_1 * 0.94, 1.0);
    // Inline function 'blink.web.fill' call
    _this__u8e3s4.fillStyle = 'rgba(255,255,255,.16)';
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, 0.0, 0.0, e);
    _this__u8e3s4.fill();
    var tmp2 = look.sd_1;
    // Inline function 'blink.web.line' call
    var width = 5.0 + 2;
    _this__u8e3s4.strokeStyle = tmp2;
    _this__u8e3s4.lineWidth = width;
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, 0.0, 0.0, e);
    _this__u8e3s4.stroke();
    _this__u8e3s4.restore();
  }
}
function ears(_this__u8e3s4, look, face) {
  if (!look.rd_1.equals(Top_EARS_getInstance()))
    return Unit_instance;
  var r = look.md_1;
  _this__u8e3s4.save();
  _this__u8e3s4.translate(0.0, -(look.ld_1 - r));
  _this__u8e3s4.rotate(face.fe(Dial_ROLL_getInstance()));
  var _iterator__ex2g4s = listOf_0([-1, 1]).g();
  while (_iterator__ex2g4s.h()) {
    var side = _iterator__ex2g4s.i();
    var x = side * r * 0.72 + face.fe(Dial_YAW_getInstance()) * r * 0.14;
    // Inline function 'blink.web.inked' call
    var color = look.kd_1.me_1;
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, x, -r * 0.78, r * 0.36);
    _this__u8e3s4.fillStyle = color;
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = 5.0;
    _this__u8e3s4.stroke();
    // Inline function 'blink.web.fill' call
    _this__u8e3s4.fillStyle = '#ff7d92';
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, x, -r * 0.78, r * 0.2);
    _this__u8e3s4.fill();
  }
  _this__u8e3s4.restore();
}
function hat(_this__u8e3s4, look, face, back) {
  var r = look.md_1;
  var turn = face.fe(Dial_YAW_getInstance()) * r * 0.2;
  var tmp = -r * 0.98;
  // Inline function 'kotlin.math.abs' call
  var x = face.fe(Dial_PITCH_getInstance());
  var y = tmp + Math.abs(x) * r * 0.03;
  _this__u8e3s4.save();
  _this__u8e3s4.translate(turn * 0.4, y);
  if (back) {
    if (look.rd_1.equals(Top_HORNS_getInstance())) {
      var _iterator__ex2g4s = listOf_0([-1, 1]).g();
      while (_iterator__ex2g4s.h()) {
        var side = _iterator__ex2g4s.i();
        // Inline function 'blink.web.inked' call
        _this__u8e3s4.beginPath();
        var x_0 = side * r * 0.5 + turn;
        _this__u8e3s4.moveTo(x_0 - side * r * 0.24, r * 0.3);
        _this__u8e3s4.quadraticCurveTo(x_0 - side * r * 0.1, -r * 0.25, x_0 + side * r * 0.3, -r * 0.46);
        _this__u8e3s4.quadraticCurveTo(x_0 + side * r * 0.42, -r * 0.05, x_0 + side * r * 0.24, r * 0.3);
        _this__u8e3s4.closePath();
        _this__u8e3s4.fillStyle = '#fff0cf';
        _this__u8e3s4.fill();
        _this__u8e3s4.strokeStyle = '#211a38';
        _this__u8e3s4.lineWidth = 5.0;
        _this__u8e3s4.stroke();
      }
    }
  } else {
    switch (look.rd_1.v1_1) {
      case 1:
        // Inline function 'blink.web.inked' call

        var color = look.sd_1;
        _this__u8e3s4.beginPath();
        _this__u8e3s4.moveTo(-r * 0.78, r * 0.3);
        _this__u8e3s4.bezierCurveTo(-r * 0.75, -r * 0.5, r * 0.75, -r * 0.5, r * 0.78, r * 0.3);
        _this__u8e3s4.quadraticCurveTo(0.0, r * 0.08, -r * 0.78, r * 0.3);
        _this__u8e3s4.closePath();
        _this__u8e3s4.fillStyle = color;
        _this__u8e3s4.fill();
        _this__u8e3s4.strokeStyle = '#211a38';
        _this__u8e3s4.lineWidth = 5.0;
        _this__u8e3s4.stroke();
        // Inline function 'blink.web.inked' call

        var color_0 = look.sd_1;
        _this__u8e3s4.beginPath();
        var x_1 = turn * 2.4;
        _this__u8e3s4.moveTo(x_1 - r * 0.6, r * 0.2);
        _this__u8e3s4.quadraticCurveTo(x_1, -r * 0.06, x_1 + r * 0.6, r * 0.2);
        _this__u8e3s4.quadraticCurveTo(x_1 + r * 0.5, r * 0.42, x_1, r * 0.36 - face.fe(Dial_PITCH_getInstance()) * r * 0.1);
        _this__u8e3s4.quadraticCurveTo(x_1 - r * 0.5, r * 0.42, x_1 - r * 0.6, r * 0.2);
        _this__u8e3s4.closePath();
        _this__u8e3s4.fillStyle = color_0;
        _this__u8e3s4.fill();
        _this__u8e3s4.strokeStyle = '#211a38';
        _this__u8e3s4.lineWidth = 5.0;
        _this__u8e3s4.stroke();
        break;
      case 2:
        // Inline function 'blink.web.inked' call

        var color_1 = look.sd_1;
        _this__u8e3s4.beginPath();
        _this__u8e3s4.moveTo(-r * 0.8, r * 0.3);
        _this__u8e3s4.bezierCurveTo(-r * 0.8, -r * 0.62, r * 0.8, -r * 0.62, r * 0.8, r * 0.3);
        _this__u8e3s4.closePath();
        _this__u8e3s4.fillStyle = color_1;
        _this__u8e3s4.fill();
        _this__u8e3s4.strokeStyle = '#211a38';
        _this__u8e3s4.lineWidth = 5.0;
        _this__u8e3s4.stroke();
        // Inline function 'blink.web.inked' call

        _this__u8e3s4.beginPath();
        box(_this__u8e3s4, -r * 0.86, r * 0.1, r * 1.72, r * 0.26, r * 0.12);
        _this__u8e3s4.fillStyle = '#fffdf6';
        _this__u8e3s4.fill();
        _this__u8e3s4.strokeStyle = '#211a38';
        _this__u8e3s4.lineWidth = 5.0;
        _this__u8e3s4.stroke();
        // Inline function 'blink.web.inked' call

        _this__u8e3s4.beginPath();
        oval(_this__u8e3s4, turn, -r * 0.46, r * 0.19);
        _this__u8e3s4.fillStyle = '#fffdf6';
        _this__u8e3s4.fill();
        _this__u8e3s4.strokeStyle = '#211a38';
        _this__u8e3s4.lineWidth = 5.0;
        _this__u8e3s4.stroke();
        break;
      case 3:
        // Inline function 'blink.web.line' call

        var width = 5.0 * 3.4;
        _this__u8e3s4.strokeStyle = '#211a38';
        _this__u8e3s4.lineWidth = width;
        _this__u8e3s4.beginPath();
        _this__u8e3s4.moveTo(-r * 0.98, r * 0.85);
        _this__u8e3s4.bezierCurveTo(-r * 1.0, -r * 0.45, r * 1.0, -r * 0.45, r * 0.98, r * 0.85);
        _this__u8e3s4.stroke();
        var tmp2 = look.sd_1;
        // Inline function 'blink.web.line' call

        var width_0 = 5.0 * 1.6;
        _this__u8e3s4.strokeStyle = tmp2;
        _this__u8e3s4.lineWidth = width_0;
        _this__u8e3s4.beginPath();
        _this__u8e3s4.moveTo(-r * 0.98, r * 0.85);
        _this__u8e3s4.bezierCurveTo(-r * 1.0, -r * 0.45, r * 1.0, -r * 0.45, r * 0.98, r * 0.85);
        _this__u8e3s4.stroke();
        var _iterator__ex2g4s_0 = listOf_0([-1, 1]).g();
        while (_iterator__ex2g4s_0.h()) {
          var side_0 = _iterator__ex2g4s_0.i();
          // Inline function 'blink.web.inked' call
          var color_2 = look.sd_1;
          _this__u8e3s4.beginPath();
          box(_this__u8e3s4, side_0 * r * 1.0 - r * 0.15 - turn * 0.3, r * 0.62, r * 0.3, r * 0.6, r * 0.13);
          _this__u8e3s4.fillStyle = color_2;
          _this__u8e3s4.fill();
          _this__u8e3s4.strokeStyle = '#211a38';
          _this__u8e3s4.lineWidth = 5.0;
          _this__u8e3s4.stroke();
        }

        break;
      case 4:
        var inductionVariable = -1;
        if (inductionVariable <= 1)
          do {
            var k = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            // Inline function 'blink.web.line' call
            var width_1 = 5.0 * 1.3;
            _this__u8e3s4.strokeStyle = '#211a38';
            _this__u8e3s4.lineWidth = width_1;
            _this__u8e3s4.beginPath();
            _this__u8e3s4.moveTo(turn + k * r * 0.08, r * 0.06);
            _this__u8e3s4.quadraticCurveTo(turn + k * r * 0.12, -r * 0.2, turn + k * r * 0.3 - face.fe(Dial_LEAN_getInstance()) * r, -r * 0.32);
            _this__u8e3s4.stroke();
          }
           while (inductionVariable <= 1);
        break;
      case 9:
        // Inline function 'blink.web.inked' call

        var color_3 = look.sd_1;
        _this__u8e3s4.beginPath();
        _this__u8e3s4.moveTo(-r * 0.92, r * 0.5);
        _this__u8e3s4.quadraticCurveTo(-r * 1.1, -r * 0.4, -r * 0.3, -r * 0.24);
        _this__u8e3s4.quadraticCurveTo(r * 0.1, -r * 0.5, r * 0.5, -r * 0.2);
        _this__u8e3s4.quadraticCurveTo(r * 1.1, -r * 0.2, r * 0.92, r * 0.5);
        _this__u8e3s4.quadraticCurveTo(r * 0.72, r * 0.18, r * 0.5 + turn, r * 0.34);
        _this__u8e3s4.quadraticCurveTo(r * 0.3 + turn, r * 0.08, turn, r * 0.36);
        _this__u8e3s4.quadraticCurveTo(-r * 0.3 + turn, r * 0.08, -r * 0.5 + turn, r * 0.34);
        _this__u8e3s4.quadraticCurveTo(-r * 0.75, r * 0.16, -r * 0.92, r * 0.5);
        _this__u8e3s4.closePath();
        _this__u8e3s4.fillStyle = color_3;
        _this__u8e3s4.fill();
        _this__u8e3s4.strokeStyle = '#211a38';
        _this__u8e3s4.lineWidth = 5.0;
        _this__u8e3s4.stroke();
        break;
      case 6:
        var _iterator__ex2g4s_1 = listOf_0([-1, 1]).g();
        while (_iterator__ex2g4s_1.h()) {
          var side_1 = _iterator__ex2g4s_1.i();
          // Inline function 'blink.web.line' call
          _this__u8e3s4.strokeStyle = '#211a38';
          _this__u8e3s4.lineWidth = 5.0;
          _this__u8e3s4.beginPath();
          _this__u8e3s4.moveTo(side_1 * r * 0.25 + turn, r * 0.08);
          _this__u8e3s4.quadraticCurveTo(side_1 * r * 0.3 + turn, -r * 0.3, side_1 * r * 0.5 + turn - face.fe(Dial_LEAN_getInstance()) * r * 2, -r * 0.5);
          _this__u8e3s4.stroke();
          // Inline function 'blink.web.inked' call
          var color_4 = look.sd_1;
          _this__u8e3s4.beginPath();
          oval(_this__u8e3s4, side_1 * r * 0.5 + turn - face.fe(Dial_LEAN_getInstance()) * r * 2, -r * 0.54, r * 0.13);
          _this__u8e3s4.fillStyle = color_4;
          _this__u8e3s4.fill();
          _this__u8e3s4.strokeStyle = '#211a38';
          _this__u8e3s4.lineWidth = 5.0;
          _this__u8e3s4.stroke();
        }

        break;
      case 7:
        var _iterator__ex2g4s_2 = listOf_0([-1, 1]).g();
        while (_iterator__ex2g4s_2.h()) {
          var side_2 = _iterator__ex2g4s_2.i();
          // Inline function 'blink.web.inked' call
          var color_5 = look.sd_1;
          _this__u8e3s4.beginPath();
          _this__u8e3s4.moveTo(turn + r * 0.35, r * 0.06);
          _this__u8e3s4.lineTo(turn + r * 0.35 + side_2 * r * 0.36, -r * 0.18);
          _this__u8e3s4.quadraticCurveTo(turn + r * 0.35 + side_2 * r * 0.46, r * 0.06, turn + r * 0.35 + side_2 * r * 0.36, r * 0.28);
          _this__u8e3s4.closePath();
          _this__u8e3s4.fillStyle = color_5;
          _this__u8e3s4.fill();
          _this__u8e3s4.strokeStyle = '#211a38';
          _this__u8e3s4.lineWidth = 5.0;
          _this__u8e3s4.stroke();
        }

        // Inline function 'blink.web.inked' call

        var color_6 = look.sd_1;
        _this__u8e3s4.beginPath();
        oval(_this__u8e3s4, turn + r * 0.35, r * 0.06, r * 0.11);
        _this__u8e3s4.fillStyle = color_6;
        _this__u8e3s4.fill();
        _this__u8e3s4.strokeStyle = '#211a38';
        _this__u8e3s4.lineWidth = 5.0;
        _this__u8e3s4.stroke();
        break;
      case 10:
        // Inline function 'blink.web.inked' call

        var color_7 = look.sd_1;
        _this__u8e3s4.beginPath();
        _this__u8e3s4.moveTo(-r * 0.7, r * 0.3);
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 4)
          do {
            var k_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var x_2 = -r * 0.7 + k_0 * r * 0.35;
            _this__u8e3s4.lineTo(x_2 + r * 0.06 + turn * 0.6, -r * (0.34 - 0.07 * abs_0(k_0 - 2 | 0)));
            _this__u8e3s4.lineTo(x_2 + r * 0.35, r * (k_0 === 4 ? 0.3 : 0.1));
          }
           while (inductionVariable_0 <= 4);
        _this__u8e3s4.quadraticCurveTo(0.0, -r * 0.02, -r * 0.7, r * 0.3);
        _this__u8e3s4.closePath();
        _this__u8e3s4.fillStyle = color_7;
        _this__u8e3s4.fill();
        _this__u8e3s4.strokeStyle = '#211a38';
        _this__u8e3s4.lineWidth = 5.0;
        _this__u8e3s4.stroke();
        break;
      case 11:
        // Inline function 'blink.web.inked' call

        var color_8 = look.sd_1;
        _this__u8e3s4.beginPath();
        oval(_this__u8e3s4, turn, -r * 0.2, r * 0.3);
        _this__u8e3s4.fillStyle = color_8;
        _this__u8e3s4.fill();
        _this__u8e3s4.strokeStyle = '#211a38';
        _this__u8e3s4.lineWidth = 5.0;
        _this__u8e3s4.stroke();
        // Inline function 'blink.web.inked' call

        var color_9 = look.sd_1;
        _this__u8e3s4.beginPath();
        _this__u8e3s4.moveTo(-r * 0.84, r * 0.42);
        _this__u8e3s4.bezierCurveTo(-r * 0.8, -r * 0.3, r * 0.8, -r * 0.3, r * 0.84, r * 0.42);
        _this__u8e3s4.quadraticCurveTo(r * 0.4 + turn, r * 0.02, turn, r * 0.16);
        _this__u8e3s4.quadraticCurveTo(-r * 0.4 + turn, r * 0.02, -r * 0.84, r * 0.42);
        _this__u8e3s4.closePath();
        _this__u8e3s4.fillStyle = color_9;
        _this__u8e3s4.fill();
        _this__u8e3s4.strokeStyle = '#211a38';
        _this__u8e3s4.lineWidth = 5.0;
        _this__u8e3s4.stroke();
        break;
      case 12:
        // Inline function 'blink.web.inked' call

        var color_10 = look.sd_1;
        _this__u8e3s4.beginPath();
        _this__u8e3s4.moveTo(turn - r * 0.4, r * 0.16);
        _this__u8e3s4.lineTo(turn + r * 0.1, -r * 0.8);
        _this__u8e3s4.lineTo(turn + r * 0.46, r * 0.12);
        _this__u8e3s4.quadraticCurveTo(turn, r * 0.3, turn - r * 0.4, r * 0.16);
        _this__u8e3s4.fillStyle = color_10;
        _this__u8e3s4.fill();
        _this__u8e3s4.strokeStyle = '#211a38';
        _this__u8e3s4.lineWidth = 5.0;
        _this__u8e3s4.stroke();
        var _iterator__ex2g4s_3 = listOf_0([to(-0.08, -0.02), to(0.2, -0.2), to(0.06, -0.45)]).g();
        while (_iterator__ex2g4s_3.h()) {
          var _destruct__k2r9zo = _iterator__ex2g4s_3.i();
          var x_3 = _destruct__k2r9zo.b9();
          var y_0 = _destruct__k2r9zo.c9();
          // Inline function 'blink.web.fill' call
          _this__u8e3s4.fillStyle = '#fffdf6';
          _this__u8e3s4.beginPath();
          oval(_this__u8e3s4, turn + x_3 * r, y_0 * r, r * 0.06);
          _this__u8e3s4.fill();
        }

        // Inline function 'blink.web.inked' call

        var width_2 = 5.0 - 1;
        _this__u8e3s4.beginPath();
        oval(_this__u8e3s4, turn + r * 0.1, -r * 0.82, r * 0.12);
        _this__u8e3s4.fillStyle = '#fffdf6';
        _this__u8e3s4.fill();
        _this__u8e3s4.strokeStyle = '#211a38';
        _this__u8e3s4.lineWidth = width_2;
        _this__u8e3s4.stroke();
        break;
      case 13:
        // Inline function 'blink.web.line' call

        var width_3 = 5.0 + 5;
        _this__u8e3s4.strokeStyle = '#211a38';
        _this__u8e3s4.lineWidth = width_3;
        _this__u8e3s4.beginPath();
        _this__u8e3s4.moveTo(turn, r * 0.08);
        _this__u8e3s4.quadraticCurveTo(turn - r * 0.08, -r * 0.2, turn - face.fe(Dial_LEAN_getInstance()) * r * 2, -r * 0.42);
        _this__u8e3s4.stroke();
        // Inline function 'blink.web.line' call

        _this__u8e3s4.strokeStyle = '#5fb233';
        _this__u8e3s4.lineWidth = 5.0;
        _this__u8e3s4.beginPath();
        _this__u8e3s4.moveTo(turn, r * 0.08);
        _this__u8e3s4.quadraticCurveTo(turn - r * 0.08, -r * 0.2, turn - face.fe(Dial_LEAN_getInstance()) * r * 2, -r * 0.42);
        _this__u8e3s4.stroke();
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < 5)
          do {
            var k_1 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var tmp2_0 = look.sd_1;
            // Inline function 'blink.web.inked' call
            var width_4 = 5.0 - 1;
            _this__u8e3s4.beginPath();
            var a = imul_0(k_1, 2) * 3.141592653589793 / 5 - 3.141592653589793 / 2;
            var tmp_0 = turn - face.fe(Dial_LEAN_getInstance()) * r * 2;
            // Inline function 'kotlin.math.cos' call
            var tmp_1 = tmp_0 + Math.cos(a) * r * 0.17;
            var tmp_2 = -r * 0.5;
            // Inline function 'kotlin.math.sin' call
            var tmp$ret$50 = Math.sin(a);
            oval(_this__u8e3s4, tmp_1, tmp_2 + tmp$ret$50 * r * 0.17, r * 0.12);
            _this__u8e3s4.fillStyle = tmp2_0;
            _this__u8e3s4.fill();
            _this__u8e3s4.strokeStyle = '#211a38';
            _this__u8e3s4.lineWidth = width_4;
            _this__u8e3s4.stroke();
          }
           while (inductionVariable_1 < 5);
        // Inline function 'blink.web.inked' call

        var width_5 = 5.0 - 1;
        _this__u8e3s4.beginPath();
        oval(_this__u8e3s4, turn - face.fe(Dial_LEAN_getInstance()) * r * 2, -r * 0.5, r * 0.1);
        _this__u8e3s4.fillStyle = '#ffd23f';
        _this__u8e3s4.fill();
        _this__u8e3s4.strokeStyle = '#211a38';
        _this__u8e3s4.lineWidth = width_5;
        _this__u8e3s4.stroke();
        break;
      default:
        break;
    }
  }
  _this__u8e3s4.restore();
}
function arm(_this__u8e3s4, look, face, habit, side) {
  var r = look.md_1;
  var h = look.ld_1;
  var k = face.fe(side < 0 ? Dial_ARM_L_getInstance() : Dial_ARM_R_getInstance());
  var sx = side * look.nd_1 * 0.86;
  var tmp0 = h * 0.42;
  // Inline function 'kotlin.math.min' call
  var b = h - r * 1.9;
  var sy = -Math.min(tmp0, b);
  var restX = side * (look.nd_1 * 1.12);
  var restY = -h * 0.12;
  var mid = -(h - r);
  var nose = new Spot(look, face, 0.0, -0.1);
  var _destruct__k2r9zo;
  switch (habit == null ? -1 : habit.v1_1) {
    case 3:
      _destruct__k2r9zo = to(side * r * 1.5, -h * 1.02);
      break;
    case 5:
      _destruct__k2r9zo = to(nose.no_1 + r * 0.5, mid + r * 0.66);
      break;
    case 6:
      _destruct__k2r9zo = to(nose.no_1 * 1.22 + r * 0.13, mid + nose.oo_1 + r * 0.2);
      break;
    default:
      _destruct__k2r9zo = to(restX, restY);
      break;
  }
  var tx = _destruct__k2r9zo.b9();
  var ty = _destruct__k2r9zo.c9();
  var x = restX + (tx - restX) * k;
  var y = restY + (ty - restY) * k;
  var bend = side * r * (0.5 + 0.35 * k);
  // Inline function 'blink.web.line' call
  var width = r * 0.24 + 5.0 * 2;
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = width;
  _this__u8e3s4.beginPath();
  arm$noodle(_this__u8e3s4, sx, sy, x, bend, y, r);
  _this__u8e3s4.stroke();
  var tmp1_safe_receiver = look.td_1;
  var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.re_1;
  var tmp2 = tmp2_elvis_lhs == null ? look.kd_1.me_1 : tmp2_elvis_lhs;
  // Inline function 'blink.web.line' call
  var width_0 = r * 0.24;
  _this__u8e3s4.strokeStyle = tmp2;
  _this__u8e3s4.lineWidth = width_0;
  _this__u8e3s4.beginPath();
  arm$noodle(_this__u8e3s4, sx, sy, x, bend, y, r);
  _this__u8e3s4.stroke();
  // Inline function 'blink.web.inked' call
  var color = look.kd_1.me_1;
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, x, y, r * 0.2);
  _this__u8e3s4.fillStyle = color;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.0;
  _this__u8e3s4.stroke();
  if (equals(habit, Habit_NOSE_getInstance()) && k > 0.3) {
    // Inline function 'blink.web.line' call
    var width_1 = r * 0.13 + 5.0 * 2;
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = width_1;
    _this__u8e3s4.beginPath();
    _this__u8e3s4.moveTo(x, y);
    _this__u8e3s4.lineTo(x - r * 0.1, y - r * 0.24);
    _this__u8e3s4.stroke();
    var tmp2_0 = look.kd_1.me_1;
    // Inline function 'blink.web.line' call
    var width_2 = r * 0.13;
    _this__u8e3s4.strokeStyle = tmp2_0;
    _this__u8e3s4.lineWidth = width_2;
    _this__u8e3s4.beginPath();
    _this__u8e3s4.moveTo(x, y);
    _this__u8e3s4.lineTo(x - r * 0.1, y - r * 0.24);
    _this__u8e3s4.stroke();
  }
}
function mouth$upper(_this__u8e3s4, w, up, tilt, wave) {
  _this__u8e3s4.moveTo(-w, -up + tilt);
  if (wave > 0.5) {
    var inductionVariable = 1;
    if (inductionVariable <= 12)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var x = -1 + i / 6.0;
        var tmp = x * w;
        var tmp_0 = -up * x * x + up * 0.25 * (1 - x * x) - tilt * x;
        // Inline function 'kotlin.math.sin' call
        var x_0 = i * 2.1;
        var tmp$ret$0 = Math.sin(x_0);
        _this__u8e3s4.lineTo(tmp, tmp_0 + tmp$ret$0 * wave);
      }
       while (inductionVariable <= 12);
  } else {
    _this__u8e3s4.quadraticCurveTo(0.0, up * 0.55, w, -up - tilt);
  }
}
function mouth$lips(_this__u8e3s4, w, up, deep, tilt, wave) {
  mouth$upper(_this__u8e3s4, w, up, tilt, wave);
  var tmp = w * 0.86;
  // Inline function 'kotlin.math.max' call
  var tmp_0 = Math.max(0.0, up) * 0.6 + deep * 1.25;
  var tmp_1 = -w * 0.86;
  // Inline function 'kotlin.math.max' call
  var tmp$ret$1 = Math.max(0.0, up);
  _this__u8e3s4.bezierCurveTo(tmp, tmp_0, tmp_1, tmp$ret$1 * 0.6 + deep * 1.25, -w, -up + tilt);
  _this__u8e3s4.closePath();
}
function arm$noodle(_this__u8e3s4, sx, sy, x, bend, y, r) {
  _this__u8e3s4.moveTo(sx, sy);
  _this__u8e3s4.quadraticCurveTo((sx + x) / 2 + bend, (sy + y) / 2 + r * 0.15, x, y);
}
function get_SHOW() {
  _init_properties_Game_kt__8erhxu();
  return SHOW;
}
var SHOW;
var static_init_called_17;
function static_init_17() {
  if (static_init_called_17)
    return Unit_instance;
  static_init_called_17 = true;
  Phase_TITLE_instance = new Phase('TITLE', 0);
  Phase_POSE_instance = new Phase('POSE', 1);
  Phase_REVEAL_instance = new Phase('REVEAL', 2);
  Phase_ALBUM_instance = new Phase('ALBUM', 3);
}
var Phase_TITLE_instance;
var Phase_POSE_instance;
var Phase_REVEAL_instance;
var Phase_ALBUM_instance;
function Phase(name, ordinal) {
  Enum.call(this, name, ordinal);
}
var static_init_called_18;
function static_init_18() {
  if (static_init_called_18)
    return Unit_instance;
  static_init_called_18 = true;
  News_TOUCH_instance = new News('TOUCH', 0);
  News_LAND_instance = new News('LAND', 1);
  News_BOMB_instance = new News('BOMB', 2);
  News_BEEP_instance = new News('BEEP', 3);
  News_CLICK_instance = new News('CLICK', 4);
  News_NEXT_instance = new News('NEXT', 5);
  News_AGAIN_instance = new News('AGAIN', 6);
  News_ALBUM_instance = new News('ALBUM', 7);
  News_HOME_instance = new News('HOME', 8);
}
var News_TOUCH_instance;
var News_LAND_instance;
var News_BOMB_instance;
var News_BEEP_instance;
var News_CLICK_instance;
var News_NEXT_instance;
var News_AGAIN_instance;
var News_ALBUM_instance;
var News_HOME_instance;
function News(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function enter($this, next) {
  $this.ll_1 = new Scene(next, $this.kl_1 === 0, !$this.an(), !$this.mm_1);
  $this.bm_1 = -1;
  $this.dm_1 = -1;
}
function to_0($this, next) {
  $this.hl_1 = next;
  $this.ml_1 = 0;
  $this.gm_1 = 0;
  $this.im_1 = -540;
  $this.jm_1 = -540;
  $this.km_1 = -540;
}
function hit($this, what) {
  $this.zl_1 = what;
  $this.dm_1 = -1;
  $this.gm_1 = $this.ml_1;
  $this.am_1 = $this.qo().jj(what);
  if ($this.am_1.equals(Touch_WARN_getInstance()))
    $this.mm_1 = true;
  $this.om_1(News_TOUCH_getInstance());
}
function shoot_0($this, shot) {
  var tmp0 = $this.ql_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var element = new Print($this.kl_1, $this.ro(), shot);
  tmp0.f(element);
  if (!$this.nl_1) {
    $this.sl_1.ck($this.so(), $this.qo());
  }
  to_0($this, Phase_REVEAL_getInstance());
  $this.om_1(News_CLICK_getInstance());
}
function proceed($this) {
  if ($this.nl_1)
    return $this.to();
  if ($this.uo() === 0 || $this.kl_1 === 23) {
    $this.yl_1 = Companion_getInstance_13().gh($this.il_1, $this.jl_1, $this.ql_1, $this.gl_1.i(), $this.gl_1.un(), $this.gl_1.wn());
    $this.gl_1.co($this.pm());
    to_0($this, Phase_ALBUM_getInstance());
    return $this.om_1(News_ALBUM_getInstance());
  }
  $this.rl_1 = $this.ro();
  var again = $this.kl_1 === 0 && !$this.so().of_1;
  if (again) {
    $this.ql_1.v2();
  } else {
    $this.kl_1 = $this.kl_1 + 1 | 0;
  }
  enter($this, again ? $this.ro() : cast($this.il_1, $this.kl_1, $this.jl_1, $this.gl_1.wn()));
  to_0($this, Phase_POSE_getInstance());
  $this.om_1(again ? News_AGAIN_getInstance() : News_NEXT_getInstance());
}
function aim($this) {
  var now = $this.qo().vi();
  var tmp = $this;
  var tmp0 = get_indices_1($this.ro().lc_1);
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var inductionVariable = tmp0.ra_1;
    var last = tmp0.sa_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        if (!(flaw($this.ro(), it, now) == null)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
       while (!(element === last));
    tmp$ret$0 = null;
  }
  var tmp0_elvis_lhs = tmp$ret$0;
  tmp.dm_1 = tmp0_elvis_lhs == null ? -1 : tmp0_elvis_lhs;
  $this.em_1 = $this.qo().vh_1;
}
function show($this, guest) {
  $this.bm_1 = guest;
  $this.dm_1 = -1;
  $this.cm_1 = $this.qo().vh_1;
  if ($this.nl_1)
    $this.qo().jj($this.qo().vi().uf_1.r(guest) ? new Pigeon(guest) : new Someone(guest));
  else {
    $this.qo().oj(guest);
  }
}
function play($this) {
  var tmp0_subject = $this.ro().qc_1;
  var beat;
  switch (tmp0_subject == null ? -1 : tmp0_subject.v1_1) {
    case 5:
      beat = 7;
      break;
    case 1:
      beat = 16;
      break;
    case 3:
      beat = 24;
      break;
    case 6:
      beat = 30;
      break;
    default:
      beat = 60;
      break;
  }
  if (equals($this.ro().qc_1, Special_SPY_getInstance()) && $this.ml_1 < 100)
    return Unit_instance;
  if ($this.ml_1 < 34)
    return Unit_instance;
  if (($this.ml_1 % beat | 0) === (imul_0(beat, 2) / 5 | 0)) {
    aim($this);
  }
  if (($this.ml_1 % beat | 0) === (imul_0(beat, 9) / 10 | 0)) {
    if ($this.ol_1 && $this.ml_1 > 60) {
      show($this, 0);
    } else if ($this.dm_1 >= 0) {
      show($this, $this.dm_1);
    }
  }
}
function Companion_16() {
  this.vo_1 = 210;
  this.wo_1 = 100;
  this.xo_1 = 80;
  this.yo_1 = 45;
  this.zo_1 = 60;
  this.ap_1 = 80;
  this.bp_1 = 130;
  this.cp_1 = 75;
  this.dp_1 = 165;
  this.ep_1 = 200;
  this.fp_1 = 1200;
  this.gp_1 = 3600;
}
var Companion_instance_16;
function Companion_getInstance_16() {
  return Companion_instance_16;
}
function Game$on$lambda(it) {
  return Unit_instance;
}
function Game$tick$lambda() {
  return Default_getInstance().da(1, 1048576);
}
function Game(book) {
  this.gl_1 = book;
  this.hl_1 = Phase_TITLE_getInstance();
  this.il_1 = 0;
  this.jl_1 = emptyList();
  this.kl_1 = 0;
  this.ml_1 = 0;
  this.nl_1 = false;
  this.ol_1 = false;
  this.pl_1 = false;
  var tmp = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp.ql_1 = ArrayList_init_$Create$();
  this.rl_1 = null;
  this.sl_1 = new Tally();
  this.tl_1 = null;
  this.ul_1 = 0;
  this.vl_1 = 0;
  this.wl_1 = 0;
  this.xl_1 = 0;
  this.zl_1 = new Someone(0);
  this.am_1 = Touch_NOTHING_getInstance();
  this.bm_1 = -1;
  this.cm_1 = 0;
  this.dm_1 = -1;
  this.em_1 = 0;
  this.fm_1 = true;
  this.gm_1 = 0;
  this.hm_1 = 0;
  this.im_1 = -540;
  this.jm_1 = -540;
  this.km_1 = -540;
  this.lm_1 = '';
  this.mm_1 = false;
  this.nm_1 = false;
  var tmp_0 = this;
  tmp_0.om_1 = Game$on$lambda;
  this.to();
}
protoOf(Game).qo = function () {
  var tmp = this.ll_1;
  if (!(tmp == null))
    return tmp;
  else {
    throwUninitializedPropertyAccessException('scene');
  }
};
protoOf(Game).ro = function () {
  return this.qo().rh_1;
};
protoOf(Game).uo = function () {
  return this.sl_1.wj_1;
};
protoOf(Game).hp = function () {
  return total(this.ql_1);
};
protoOf(Game).ip = function () {
  var tmp0 = this.ql_1;
  var tmp$ret$0;
  $l$block_1: {
    // Inline function 'kotlin.collections.takeLastWhile' call
    if (tmp0.j()) {
      tmp$ret$0 = emptyList();
      break $l$block_1;
    }
    var iterator = tmp0.q(tmp0.l());
    while (iterator.g3()) {
      if (!iterator.i3().of_1) {
        iterator.i();
        var expectedSize = tmp0.l() - iterator.h3() | 0;
        if (expectedSize === 0) {
          tmp$ret$0 = emptyList();
          break $l$block_1;
        }
        // Inline function 'kotlin.apply' call
        var this_0 = ArrayList_init_$Create$_0(expectedSize);
        while (iterator.h()) {
          this_0.f(iterator.i());
        }
        tmp$ret$0 = this_0;
        break $l$block_1;
      }
    }
    tmp$ret$0 = toList(tmp0);
  }
  return tmp$ret$0.l();
};
protoOf(Game).um = function () {
  return this.hp() + this.ul_1 | 0;
};
protoOf(Game).vm = function () {
  var tmp0_safe_receiver = this.tl_1;
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.ng_1;
  return (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) + this.bk() | 0;
};
protoOf(Game).bk = function () {
  return this.sl_1.bk();
};
protoOf(Game).so = function () {
  return last(this.ql_1);
};
protoOf(Game).pm = function () {
  var tmp = this.yl_1;
  if (!(tmp == null))
    return tmp;
  else {
    throwUninitializedPropertyAccessException('round');
  }
};
protoOf(Game).an = function () {
  return this.hm_1 > 1;
};
protoOf(Game).jp = function () {
  return this.kl_1 === 0 && this.hl_1.equals(Phase_POSE_getInstance()) && !this.nl_1 && (this.ml_1 - this.im_1 | 0) < 120;
};
protoOf(Game).kp = function () {
  return this.sl_1.ak_1;
};
protoOf(Game).lp = function () {
  return this.sl_1.zj_1;
};
protoOf(Game).mp = function () {
  var last = this.pm();
  var earned = this.bk();
  this.to();
  this.tl_1 = last;
  this.ul_1 = earned;
  this.om_1(News_HOME_getInstance());
};
protoOf(Game).to = function () {
  this.tl_1 = null;
  this.ul_1 = 0;
  this.xl_1 = 0;
  this.il_1 = Default_getInstance().da(1, 1048576);
  this.jl_1 = this.gl_1.zn();
  this.ql_1.v2();
  this.kl_1 = 0;
  this.sl_1 = new Tally();
  this.km_1 = -540;
  this.lm_1 = '';
  this.hm_1 = 0;
  this.mm_1 = false;
  this.nm_1 = false;
  this.rl_1 = null;
  this.nl_1 = false;
  this.pl_1 = false;
  enter(this, cast(this.il_1, 0, this.jl_1, this.gl_1.wn()));
  to_0(this, Phase_TITLE_getInstance());
  this.om_1(News_HOME_getInstance());
};
protoOf(Game).np = function () {
  this.to();
  this.lm_1 = 'Rematch! Swap places!';
};
protoOf(Game).op = function () {
  this.to();
  enter(this, this.ro());
  to_0(this, Phase_POSE_getInstance());
};
protoOf(Game).pp = function (place) {
  this.xl_1 = 0;
  if (this.kl_1 === 0)
    this.im_1 = this.ml_1;
  if (this.hl_1.equals(Phase_REVEAL_getInstance()) && !this.nl_1)
    this.jm_1 = this.ml_1;
  if (this.nl_1 || this.kl_1 === 0 || !this.hl_1.equals(Phase_POSE_getInstance()))
    return Unit_instance;
  if (!this.qo().pj(place)) {
    this.km_1 = this.ml_1;
    return Unit_instance;
  }
  this.hm_1 = this.hm_1 + 1 | 0;
  this.om_1(News_BOMB_getInstance());
};
protoOf(Game).qp = function (place, $super) {
  place = place === VOID ? Default_getInstance().t(5) : place;
  var tmp;
  if ($super === VOID) {
    this.pp(place);
    tmp = Unit_instance;
  } else {
    tmp = $super.pp.call(this, place);
  }
  return tmp;
};
protoOf(Game).rp = function () {
  this.xl_1 = 0;
};
protoOf(Game).sp = function (on) {
  this.xl_1 = 0;
  if (this.nl_1 || this.pl_1)
    return this.to();
  switch (this.hl_1.v1_1) {
    case 0:
      if (on instanceof Someone) {
        enter(this, this.ro());
        to_0(this, Phase_POSE_getInstance());
        hit(this, on);
      }

      break;
    case 1:
      if (on == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        hit(this, on);
      }

      break;
    case 2:
      if (this.ml_1 > (this.so().of_1 ? 45 : 80)) {
        proceed(this);
      }

      break;
    case 3:
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
};
protoOf(Game).tp = function () {
  this.yl_1 = Companion_getInstance_13().gh(this.il_1, this.jl_1, this.ql_1, Companion_instance_15.qn(), this.gl_1.un(), this.gl_1.wn());
  this.gl_1.do(this.pm());
};
protoOf(Game).up = function () {
  this.ml_1 = this.ml_1 + 1 | 0;
  this.xl_1 = this.xl_1 + 1 | 0;
  if (!this.nl_1 && this.xl_1 > 1200 && (this.hl_1.equals(Phase_POSE_getInstance()) || this.hl_1.equals(Phase_REVEAL_getInstance())))
    return this.to();
  switch (this.hl_1.v1_1) {
    case 0:
      if (this.pl_1) {
        if (this.ml_1 > 540) {
          this.to();
        }
      } else {
        this.qo().qj();
        var tmp = this;
        var tmp_0;
        var tmp0 = get_indices_1(this.ro().lc_1);
        var tmp$ret$0;
        $l$block_0: {
          // Inline function 'kotlin.collections.all' call
          var tmp_1;
          if (isInterface(tmp0, Collection)) {
            tmp_1 = tmp0.j();
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
          var inductionVariable = tmp0.ra_1;
          var last = tmp0.sa_1;
          if (inductionVariable <= last)
            do {
              var element = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              var it = element;
              if (!(flaw(this.ro(), it, this.qo().vi()) == null)) {
                tmp$ret$0 = false;
                break $l$block_0;
              }
            }
             while (!(element === last));
          tmp$ret$0 = true;
        }
        if (tmp$ret$0) {
          tmp_0 = this.wl_1 + 1 | 0;
        } else {
          tmp_0 = 0;
        }
        tmp.wl_1 = tmp_0;
        if (this.wl_1 > 80) {
          this.wl_1 = 0;
          enter(this, this.ro());
        }
        if ((this.ml_1 % 210 | 0) === 35) {
          aim(this);
        }
        if ((this.ml_1 % 210 | 0) === 105 && this.dm_1 >= 0) {
          show(this, this.dm_1);
        }
        if (!(this.tl_1 == null)) {
          var tmp_2;
          var tmp0_0 = this.ml_1;
          // Inline function 'kotlin.comparisons.minOf' call
          var b = this.xl_1;
          if (Math.min(tmp0_0, b) > 3600) {
            this.to();
            tmp_2 = Unit_instance;
          } else {
            tmp_2 = Unit_instance;
          }
          return tmp_2;
        }
        var alone = this.ml_1 > 660;
        if (alone && (this.vl_1 % (get_SHOW().l() + 1 | 0) | 0) === 1) {
          this.vl_1 = this.vl_1 + 1 | 0;
          if (this.gl_1.bo().l() >= 10) {
            this.pl_1 = true;
            to_0(this, Phase_TITLE_getInstance());
          }
        } else if (alone) {
          this.nl_1 = true;
          this.ol_1 = false;
          var _unary__edvuaz = this.vl_1;
          this.vl_1 = _unary__edvuaz + 1 | 0;
          var next = coerceAtLeast((_unary__edvuaz % (get_SHOW().l() + 1 | 0) | 0) - 1 | 0, 0);
          var what = get_SHOW().k(next);
          if (what == null) {
            this.ol_1 = next > 0;
            enter(this, this.ro());
          } else {
            // Inline function 'kotlin.sequences.firstNotNullOf' call
            var tmp0_1 = generateSequence(Game$tick$lambda);
            var tmp$ret$4;
            $l$block_2: {
              // Inline function 'kotlin.sequences.firstNotNullOfOrNull' call
              var _iterator__ex2g4s = tmp0_1.g();
              while (_iterator__ex2g4s.h()) {
                var element_0 = _iterator__ex2g4s.i();
                var tmp0_2 = numberRangeToNumber(4, 8);
                var tmp$ret$6;
                $l$block_1: {
                  // Inline function 'kotlin.collections.firstOrNull' call
                  var inductionVariable_0 = tmp0_2.ra_1;
                  var last_0 = tmp0_2.sa_1;
                  if (inductionVariable_0 <= last_0)
                    do {
                      var element_1 = inductionVariable_0;
                      inductionVariable_0 = inductionVariable_0 + 1 | 0;
                      var it_0 = element_1;
                      if (equals(cast(element_0, it_0).qc_1, what)) {
                        tmp$ret$6 = element_1;
                        break $l$block_1;
                      }
                    }
                     while (!(element_1 === last_0));
                  tmp$ret$6 = null;
                }
                var tmp0_safe_receiver = tmp$ret$6;
                var tmp_3;
                if (tmp0_safe_receiver == null) {
                  tmp_3 = null;
                } else {
                  // Inline function 'kotlin.let' call
                  tmp_3 = to(element_0, tmp0_safe_receiver);
                }
                var result = tmp_3;
                if (!(result == null)) {
                  tmp$ret$4 = result;
                  break $l$block_2;
                }
              }
              tmp$ret$4 = null;
            }
            var tmp0_elvis_lhs = tmp$ret$4;
            var tmp_4;
            if (tmp0_elvis_lhs == null) {
              throw NoSuchElementException_init_$Create$_0('No element of the sequence was transformed to a non-null value.');
            } else {
              tmp_4 = tmp0_elvis_lhs;
            }
            var _destruct__k2r9zo = tmp_4;
            var from = _destruct__k2r9zo.b9();
            var n = _destruct__k2r9zo.c9();
            this.kl_1 = n;
            enter(this, cast(from, n, this.jl_1, this.gl_1.wn()));
          }
          to_0(this, Phase_POSE_getInstance());
        }
      }

      break;
    case 1:
      if (this.nl_1) {
        play(this);
      } else if (this.kl_1 === 0 && (this.ml_1 - this.gm_1 | 0) > 100 && (this.dm_1 < 0 || flaw(this.ro(), this.dm_1, this.qo().vi()) == null)) {
        aim(this);
      }

      var birds = this.qo().vi().uf_1.l();
      var bomb = this.qo().cj();
      var shot = this.qo().qj();
      if (this.qo().vi().uf_1.l() > birds && this.qo().vh_1 > 1)
        this.om_1(News_LAND_getInstance());
      if (bomb === 0 && this.qo().cj() > 0)
        this.om_1(News_BOMB_getInstance());
      if (!(shot == null)) {
        shoot_0(this, shot);
      } else if ((this.kl_1 > 0 || this.qo().bj() < this.ro().mc_1) && (this.qo().bj() % 60 | 0) === 0)
        this.om_1(News_BEEP_getInstance());
      break;
    case 2:
      if (this.ml_1 > (!this.so().of_1 ? 165 : this.so().fg() ? 200 : this.kl_1 < 3 ? 130 : 75)) {
        proceed(this);
      }

      break;
    case 3:
      var tmp0_3 = this.ml_1;
      // Inline function 'kotlin.comparisons.minOf' call

      var b_0 = this.xl_1;
      if (Math.min(tmp0_3, b_0) > 3600) {
        this.to();
      }

      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
};
function Phase_TITLE_getInstance() {
  static_init_17();
  return Phase_TITLE_instance;
}
function Phase_POSE_getInstance() {
  static_init_17();
  return Phase_POSE_instance;
}
function Phase_REVEAL_getInstance() {
  static_init_17();
  return Phase_REVEAL_instance;
}
function Phase_ALBUM_getInstance() {
  static_init_17();
  return Phase_ALBUM_instance;
}
function News_TOUCH_getInstance() {
  static_init_18();
  return News_TOUCH_instance;
}
function News_LAND_getInstance() {
  static_init_18();
  return News_LAND_instance;
}
function News_BOMB_getInstance() {
  static_init_18();
  return News_BOMB_instance;
}
function News_BEEP_getInstance() {
  static_init_18();
  return News_BEEP_instance;
}
function News_CLICK_getInstance() {
  static_init_18();
  return News_CLICK_instance;
}
function News_NEXT_getInstance() {
  static_init_18();
  return News_NEXT_instance;
}
function News_AGAIN_getInstance() {
  static_init_18();
  return News_AGAIN_instance;
}
function News_ALBUM_getInstance() {
  static_init_18();
  return News_ALBUM_instance;
}
function News_HOME_getInstance() {
  static_init_18();
  return News_HOME_instance;
}
var properties_initialized_Game_kt_8p3p0;
function _init_properties_Game_kt__8erhxu() {
  if (!properties_initialized_Game_kt_8p3p0) {
    properties_initialized_Game_kt_8p3p0 = true;
    SHOW = listOf_0([null, Special_TROPHY_getInstance(), Special_SPY_getInstance(), Special_PARK_getInstance(), null, Special_PIES_getInstance(), Special_NURSERY_getInstance()]);
  }
}
function get_PANELS() {
  _init_properties_Input_kt__b04mg8();
  return PANELS;
}
var PANELS;
function get_KEYS() {
  _init_properties_Input_kt__b04mg8();
  return KEYS;
}
var KEYS;
function get_ARROWS() {
  _init_properties_Input_kt__b04mg8();
  return ARROWS;
}
var ARROWS;
function get_PLACE() {
  _init_properties_Input_kt__b04mg8();
  return PLACE;
}
var PLACE;
function _get_page__dbvli4($this) {
  return ensureNotNull(document.body).getAttribute('data-page');
}
function _get_open__dblcg1($this) {
  return !(_get_page__dbvli4($this) == null);
}
function uncover($this) {
  return ensureNotNull(document.body).removeAttribute('data-page');
}
function onButton($this, target) {
  var tmp0_safe_receiver = target instanceof Element ? target : null;
  return !((tmp0_safe_receiver == null ? null : tmp0_safe_receiver.closest('button')) == null);
}
function key_0($this, event) {
  var code = event.code;
  if (code === 'Escape' && _get_page__dbvli4($this) === 'large') {
    uncover($this);
  }
  if (event.repeat || _get_open__dblcg1($this))
    return Unit_instance;
  if (code === 'KeyB')
    return $this.vp_1.pp($this.vp_1.fm_1 ? getValue(get_PLACE(), 'KeyB') : Default_getInstance().t(5));
  if ($this.vp_1.hl_1.equals(Phase_POSE_getInstance()) && !$this.vp_1.nl_1 && $this.vp_1.fm_1)
    return friend($this, event);
  if ($this.vp_1.hl_1.equals(Phase_REVEAL_getInstance()) && !$this.vp_1.nl_1 && $this.vp_1.fm_1)
    return $this.vp_1.qp();
  if ($this.vp_1.hl_1.equals(Phase_TITLE_getInstance()) || $this.vp_1.nl_1)
    $this.vp_1.fm_1 = false;
  var number = toIntOrNull(event.key);
  var arrow = get_ARROWS().s1(code);
  if (!(number == null)) {
    $this.wp_1.or_1 = true;
    $this.vp_1.sp($this.wp_1.wr(number));
  } else if (!(arrow == null)) {
    $this.wp_1.vr(arrow);
  } else if (get_KEYS().r(code) && !onButton($this, event.target)) {
    event.preventDefault();
    if (!$this.vp_1.hl_1.equals(Phase_ALBUM_getInstance())) {
      $this.vp_1.sp($this.wp_1.ur());
    } else if (!$this.vp_1.fm_1 && $this.vp_1.ml_1 > 60)
      $this.xp_1();
  }
}
function friend($this, event) {
  if (event.ctrlKey || event.metaKey || event.altKey)
    return Unit_instance;
  var place = get_PLACE().s1(event.code);
  if (!(event.key.length === 1) && !get_KEYS().r(event.code) && place == null)
    return Unit_instance;
  event.preventDefault();
  if (place == null) {
    $this.vp_1.qp();
  } else {
    $this.vp_1.pp(place);
  }
}
function down($this, event) {
  if (_get_open__dblcg1($this) || onButton($this, event.target))
    return Unit_instance;
  if (!$this.vp_1.hl_1.equals(Phase_ALBUM_getInstance())) {
    $this.vp_1.fm_1 = true;
    $this.wp_1.or_1 = false;
  }
  var _destruct__k2r9zo = to(event.clientX, event.clientY);
  var x = _destruct__k2r9zo.b9();
  var y = _destruct__k2r9zo.c9();
  var on = $this.wp_1.xr(x, y);
  if (!$this.wp_1.yr(event.pointerId, on, x, y)) {
    $this.vp_1.sp(on);
  }
}
function Input$lambda(this$0) {
  return function (it) {
    this$0.vp_1.rp();
    this$0.yp_1 = window.performance.now();
    return Unit_instance;
  };
}
function Input$lambda_0(this$0) {
  return function (it) {
    key_0(this$0, it instanceof KeyboardEvent ? it : THROW_CCE());
    return Unit_instance;
  };
}
function Input$lambda_1(this$0) {
  return function (it) {
    down(this$0, it instanceof PointerEvent ? it : THROW_CCE());
    return Unit_instance;
  };
}
function Input$lambda_2(this$0) {
  return function (it) {
    if (!(it instanceof PointerEvent))
      THROW_CCE();
    var tmp0 = this$0.wp_1.zr(it.pointerId, it.clientX, it.clientY);
    var tmp2_forEach_this = this$0.vp_1;
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      tmp2_forEach_this.sp(element);
    }
    return Unit_instance;
  };
}
function Input$lambda_3(this$0) {
  return function (it) {
    if (!(it instanceof PointerEvent))
      THROW_CCE();
    var tmp0_safe_receiver = this$0.wp_1.as(it.pointerId);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      this$0.vp_1.sp(tmp0_safe_receiver);
    }
    return Unit_instance;
  };
}
function Input$lambda_4(this$0) {
  return function (it) {
    this$0.vp_1.pp(Default_getInstance().t(3));
    return Unit_instance;
  };
}
function Input$lambda_5(it) {
  it.preventDefault();
  return Unit_instance;
}
function Input$lambda_6(it) {
  it.preventDefault();
  return Unit_instance;
}
function Input(game, screen, next) {
  this.vp_1 = game;
  this.wp_1 = screen;
  this.xp_1 = next;
  this.yp_1 = 0.0;
  this.zp_1 = new Pads();
  this.aq_1 = false;
  this.bq_1 = false;
  this.cq_1 = 0;
  var _iterator__ex2g4s = listOf_0(['pointerdown', 'keydown']).g();
  while (_iterator__ex2g4s.h()) {
    var what = _iterator__ex2g4s.i();
    var tmp = window;
    tmp.addEventListener(what, Input$lambda(this), true);
  }
  var tmp_0 = window;
  tmp_0.addEventListener('keydown', Input$lambda_0(this));
  var tmp_1 = window;
  tmp_1.addEventListener('pointerdown', Input$lambda_1(this));
  var tmp_2 = window;
  tmp_2.addEventListener('pointermove', Input$lambda_2(this));
  var _iterator__ex2g4s_0 = listOf_0(['pointerup', 'pointercancel']).g();
  while (_iterator__ex2g4s_0.h()) {
    var end = _iterator__ex2g4s_0.i();
    var tmp_3 = window;
    tmp_3.addEventListener(end, Input$lambda_3(this));
  }
  var tmp_4 = find('bomb');
  tmp_4.addEventListener('pointerdown', Input$lambda_4(this));
  var tmp_5 = find('bomb');
  tmp_5.addEventListener('mousedown', Input$lambda_5);
  var tmp_6 = window;
  tmp_6.addEventListener('contextmenu', Input$lambda_6);
  var tmp_7 = document.activeElement;
  var tmp0_safe_receiver = tmp_7 instanceof HTMLButtonElement ? tmp_7 : null;
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.blur();
  }
}
protoOf(Input).bs = function () {
  return _get_open__dblcg1(this) && !(_get_page__dbvli4(this) === 'large');
};
protoOf(Input).cs = function (now) {
  this.wp_1.tr_1 = this.zp_1.ds();
  var down = this.zp_1.es(0) && !_get_open__dblcg1(this);
  if (down && !this.aq_1) {
    if (this.vp_1.hl_1.equals(Phase_TITLE_getInstance()) || this.vp_1.nl_1)
      this.vp_1.fm_1 = false;
    if (!this.vp_1.hl_1.equals(Phase_ALBUM_getInstance())) {
      this.vp_1.sp(this.wp_1.ur());
    } else if (this.vp_1.ml_1 > 60)
      this.xp_1();
  }
  this.aq_1 = down;
  var way = this.zp_1.fs(0);
  if (!(way === 0) && !(way === this.cq_1) && !_get_open__dblcg1(this)) {
    this.wp_1.vr(way);
  }
  this.cq_1 = way;
  var bomb = this.zp_1.es(1);
  if (bomb && !this.bq_1 && !_get_open__dblcg1(this)) {
    // Inline function 'kotlin.let' call
    var it = this.zp_1.fs(1);
    if (it === 0) {
      this.vp_1.qp();
    } else {
      this.vp_1.pp(2 + imul_0(2, it) | 0);
    }
  }
  this.bq_1 = bomb;
  if (contains(get_PANELS(), _get_page__dbvli4(this)) && now - this.yp_1 > 60000) {
    uncover(this);
  }
};
var properties_initialized_Input_kt_tklayu;
function _init_properties_Input_kt__b04mg8() {
  if (!properties_initialized_Input_kt_tklayu) {
    properties_initialized_Input_kt_tklayu = true;
    PANELS = setOf_0(['staff', 'ask', 'crowd']);
    KEYS = setOf_0(['Space', 'Enter']);
    ARROWS = mapOf_0([to('ArrowLeft', -1), to('ArrowRight', 1)]);
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0 = listOf_0(['1234567890', 'QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM']);
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      // Inline function 'kotlin.text.mapIndexed' call
      // Inline function 'kotlin.text.mapIndexedTo' call
      var destination_0 = ArrayList_init_$Create$_0(charSequenceLength(element));
      var index = 0;
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(element)) {
        var item = charSequenceGet(element, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        var tmp$ret$5 = to(isDigit(item) ? 'Digit' + toString(item) : 'Key' + toString(item), _unary__edvuaz / 2 | 0);
        destination_0.f(tmp$ret$5);
      }
      var list = destination_0;
      addAll(destination, list);
    }
    PLACE = plus_1(toMap(destination), mapOf_0([to('ArrowLeft', 0), to('ArrowDown', 2), to('ArrowUp', 2), to('ArrowRight', 4), to('Space', 2), to('Comma', 3), to('Period', 4), to('Semicolon', 4), to('Slash', 4)]));
  }
}
function main() {
  // Inline function 'kotlin.js.asDynamic' call
  var pages = window.navigator.serviceWorker;
  if (pages != undefined) {
    pages.register('worker.js').catch(main$lambda);
  }
  // Inline function 'kotlin.js.asDynamic' call
  var tmp0_safe_receiver = document.fonts;
  if (tmp0_safe_receiver == null)
    null;
  else
    tmp0_safe_receiver.load('800 30px Figtree');
  var book = new Book();
  var sound = new Sound();
  var game = new Game(book);
  var screen = new Screen(game, book, sound);
  var tmp = game;
  tmp.om_1 = Screen$news$ref(screen);
  screen.gs(News_HOME_getInstance());
  if (window.location.search === '?check') {
    // Inline function 'kotlin.js.asDynamic' call
    window.game = main$lambda_0(game, screen);
  }
  var next = main$lambda_1(screen, game, book);
  buttons(game, screen, sound, next);
  staff(game, book, screen);
  awake();
  var tmp1_safe_receiver = Companion_getInstance_13().jg(drop_0(window.location.hash, 1));
  if (tmp1_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    screen.qq_1.dn(tmp1_safe_receiver);
  }
  run(game, screen, sound, new Input(game, screen, next));
}
function insight(game, screen) {
  var o = {};
  o.left = game.qo().bj();
  o.number = game.kl_1;
  o.wrong = screen.hs();
  o.faces = screen.is();
  o.stars = game.hp();
  o.bomb = game.qo().cj();
  var tmp0_safe_receiver = game.ro().qc_1;
  o.special = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.u1_1;
  return o;
}
function buttons(game, screen, sound, next) {
  var body = ensureNotNull(document.body);
  buttons$calm(game, 'again', next);
  buttons$calm(game, 'another', buttons$lambda(game, screen));
  buttons$calm(game, 'save', buttons$lambda_0(screen));
  buttons$click('large', buttons$lambda_1(body));
  buttons$click('mute', buttons$lambda_2(sound, body));
  body.classList.toggle('muted', sound.al_1);
}
function run(game, screen, sound, input) {
  var last = {_v: window.performance.now()};
  var owed = {_v: 0.0};
  var trouble = {_v: 0};
  var tmp = window;
  tmp.requestAnimationFrame(run$loop$ref(owed, last, input, game, sound, screen, trouble));
}
function listen(game, sound) {
  var tick = game.qo().vh_1;
  if (!(dark(game.ro(), tick) === dark(game.ro(), tick - 1 | 0))) {
    sound.js();
  }
  var t = tick / 60;
  var shot = game.qo().vi();
  var iterator = game.ro().lc_1.g();
  var index = 0;
  while (iterator.h()) {
    var i = index;
    index = index + 1 | 0;
    var g = iterator.i();
    if (!(flaw(game.ro(), i, shot) == null)) {
      var _iterator__ex2g4s = noises(g.ad_1, t - 1.0 / 60, t).g();
      while (_iterator__ex2g4s.h()) {
        var n = _iterator__ex2g4s.i();
        sound.ks(n, g.zc_1, 0.4);
      }
    }
  }
}
function main$lambda(_unused_var__etf5q3) {
  return Unit_instance;
}
function main$lambda_0($game, $screen) {
  return function () {
    return insight($game, $screen);
  };
}
function main$lambda_1($screen, $game, $book) {
  return function () {
    var tmp;
    if ($screen.qq_1.xm()) {
      $game.mp();
      tmp = Unit_instance;
    } else if (!($game.tl_1 == null)) {
      $game.np();
      tmp = Unit_instance;
    } else if ($book.ym()) {
      $game.op();
      tmp = Unit_instance;
    } else {
      $game.to();
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function buttons$click$lambda($then) {
  return function (it) {
    $then();
    return Unit_instance;
  };
}
function buttons$calm$lambda($game, $then) {
  return function () {
    if ($game.ml_1 > 60)
      $then();
    return Unit_instance;
  };
}
function buttons$click(id, then) {
  var tmp = find(id);
  return tmp.addEventListener('click', buttons$click$lambda(then));
}
function buttons$calm($game, id, then) {
  return buttons$click(id, buttons$calm$lambda($game, then));
}
function buttons$lambda($game, $screen) {
  return function () {
    $game.tp();
    $screen.qq_1.zm();
    return Unit_instance;
  };
}
function buttons$lambda$lambda($screen) {
  return function () {
    $screen.ls('save', 'Save pictures');
    return Unit_instance;
  };
}
function buttons$lambda_0($screen) {
  return function () {
    keep($screen.qq_1.en(), 'nobody-blink.png', 'I had one job: nobody blinks. https://jacobdackman.github.io/nobody-blink/');
    $screen.ls('save', 'Here you are!');
    var tmp = window;
    tmp.setTimeout(buttons$lambda$lambda($screen), 2500);
    return Unit_instance;
  };
}
function buttons$lambda_1($body) {
  return function () {
    $body.removeAttribute('data-page');
    return Unit_instance;
  };
}
function buttons$lambda_2($sound, $body) {
  return function () {
    $sound.ms(!$sound.al_1);
    $body.classList.toggle('muted', $sound.al_1);
    return Unit_instance;
  };
}
function run$loop$ref($owed, $last, $input, $game, $sound, $screen, $trouble) {
  return constructCallableReference(function (p0) {
    run$loop($owed, $last, $input, $game, $sound, $screen, $trouble, p0);
    return Unit_instance;
  }, 1, 0, 4, 'loop', [$owed, $last, $input, $game, $sound, $screen, $trouble]);
}
function run$loop(owed, last, $input, $game, $sound, $screen, trouble, now) {
  var tmp = window;
  tmp.requestAnimationFrame(run$loop$ref(owed, last, $input, $game, $sound, $screen, trouble));
  // Inline function 'kotlin.comparisons.minOf' call
  var a = owed._v + (now - last._v) * 60 / 1000;
  owed._v = Math.min(a, 5.0);
  last._v = now;
  try {
    $input.cs(now);
    $l$loop: while (owed._v >= 1) {
      owed._v = owed._v - 1;
      if ($input.bs())
        continue $l$loop;
      $game.up();
      if (!$game.nl_1 && $game.hl_1.equals(Phase_POSE_getInstance())) {
        listen($game, $sound);
      }
    }
    $screen.cn(now / 1000);
    trouble._v = 0;
  } catch ($p) {
    if ($p instanceof Error) {
      var e = $p;
      if (trouble._v === 0) {
        console.error(e);
      }
      trouble._v = trouble._v + 1 | 0;
      if ((trouble._v % 30 | 0) === 0) {
        $game.to();
      }
    } else {
      throw $p;
    }
  }
}
function mainWrapper() {
  main();
}
function _get_all__e6589c($this) {
  // Inline function 'kotlin.js.asDynamic' call
  var navigator = window.navigator;
  if (navigator.getGamepads == undefined)
    return emptyList();
  var tmp = navigator.getGamepads();
  return filterNotNull((!(tmp == null) ? isArray(tmp) : false) ? tmp : THROW_CCE());
}
function on($this, pad, button) {
  var tmp0_safe_receiver = pad.buttons[button];
  return (tmp0_safe_receiver == null ? null : tmp0_safe_receiver.pressed) == true;
}
function Companion_17() {
  this.ns_1 = 14;
  this.os_1 = 15;
}
var Companion_instance_17;
function Companion_getInstance_17() {
  return Companion_instance_17;
}
function Pads() {
}
protoOf(Pads).ds = function () {
  return _get_all__e6589c(this).l();
};
protoOf(Pads).es = function (n) {
  var tmp0_elvis_lhs = getOrNull_0(_get_all__e6589c(this), n);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return false;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var pad = tmp;
  var tmp0 = until(0, 4);
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp_0;
    if (isInterface(tmp0, Collection)) {
      tmp_0 = tmp0.j();
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var inductionVariable = tmp0.ra_1;
    var last = tmp0.sa_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        if (on(this, pad, it)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
       while (!(element === last));
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
};
protoOf(Pads).fs = function (n) {
  var tmp0_elvis_lhs = getOrNull_0(_get_all__e6589c(this), n);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return 0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var pad = tmp;
  var tmp_0 = pad.axes[0];
  var tmp1_elvis_lhs = (!(tmp_0 == null) ? typeof tmp_0 === 'number' : false) ? tmp_0 : null;
  var stick = tmp1_elvis_lhs == null ? 0.0 : tmp1_elvis_lhs;
  return stick < -0.5 || on(this, pad, 14) ? -1 : stick > 0.5 || on(this, pad, 15) ? 1 : 0;
};
function canvas(width, height) {
  var tmp = document.createElement('canvas');
  // Inline function 'kotlin.also' call
  var this_0 = tmp instanceof HTMLCanvasElement ? tmp : THROW_CCE();
  this_0.width = width;
  this_0.height = height;
  return this_0;
}
function pen(_this__u8e3s4) {
  var tmp = _this__u8e3s4.getContext('2d');
  return tmp instanceof CanvasRenderingContext2D ? tmp : THROW_CCE();
}
function oval(_this__u8e3s4, x, y, rx, ry) {
  ry = ry === VOID ? rx : ry;
  _this__u8e3s4.moveTo(x + rx, y);
  _this__u8e3s4.ellipse(x, y, rx, ry, 0.0, 0.0, 2 * 3.141592653589793);
}
function box(_this__u8e3s4, x, y, w, h, r) {
  r = r === VOID ? 0.0 : r;
  if (r === 0.0) {
    _this__u8e3s4.rect(x, y, w, h);
  } else {
    _this__u8e3s4.moveTo(x + r, y);
    _this__u8e3s4.arcTo(x + w, y, x + w, y + h, r);
    _this__u8e3s4.arcTo(x + w, y + h, x, y + h, r);
    _this__u8e3s4.arcTo(x, y + h, x, y, r);
    _this__u8e3s4.arcTo(x, y, x + w, y, r);
    _this__u8e3s4.closePath();
  }
}
function corners(_this__u8e3s4, at) {
  var nestedLast = at.length - 1 | 0;
  var inductionVariable = 0;
  var last = getProgressionLastElement(0, nestedLast, 2);
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 2 | 0;
      if (i === 0) {
        _this__u8e3s4.moveTo(at[0], at[1]);
      } else {
        _this__u8e3s4.lineTo(at[i], at[i + 1 | 0]);
      }
    }
     while (!(i === last));
  _this__u8e3s4.closePath();
}
function Aim(guest, part, size, least) {
  size = size === VOID ? 0.3 : size;
  least = least === VOID ? 1.4 : least;
  this.ps_1 = guest;
  this.qs_1 = part;
  this.rs_1 = size;
  this.ss_1 = least;
}
function Word(x, y, half, size) {
  this.ts_1 = x;
  this.us_1 = y;
  this.vs_1 = half;
  this.ws_1 = size;
}
protoOf(Word).xs = function (o) {
  var tmp;
  // Inline function 'kotlin.math.abs' call
  var x = this.ts_1 - o.ts_1;
  if (Math.abs(x) < this.vs_1 + o.vs_1) {
    // Inline function 'kotlin.math.abs' call
    var x_0 = this.us_1 - o.us_1;
    tmp = Math.abs(x_0) < (this.ws_1 + o.ws_1) * 0.48;
  } else {
    tmp = false;
  }
  return tmp;
};
function words($this, guests) {
  // Inline function 'kotlin.collections.mutableMapOf' call
  var all = LinkedHashMap_init_$Create$();
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = guests.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (!($this.dk_1.mf_1.k(element) == null)) {
      destination.f(element);
    }
  }
  // Inline function 'kotlin.collections.sortedBy' call
  // Inline function 'kotlin.comparisons.compareBy' call
  var tmp = Photo$words$lambda($this);
  var tmp$ret$5 = new sam$kotlin_Comparator$0_4(tmp);
  var _iterator__ex2g4s_0 = sortedWith(destination, tmp$ret$5).g();
  $l$loop: while (_iterator__ex2g4s_0.h()) {
    var g = _iterator__ex2g4s_0.i();
    var flaw = ensureNotNull($this.dk_1.mf_1.k(g));
    var _destruct__k2r9zo = $this.ys(g);
    var x = _destruct__k2r9zo.b9();
    var y = _destruct__k2r9zo.c9();
    var r = _destruct__k2r9zo.yb();
    var tmp_0;
    if (flaw.equals(Flaw_LATE_getInstance())) {
      var tmp0 = all.z3();
      var tmp$ret$6;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_1;
        if (isInterface(tmp0, Collection)) {
          tmp_1 = tmp0.j();
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$6 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s_1 = tmp0.g();
        while (_iterator__ex2g4s_1.h()) {
          var element_0 = _iterator__ex2g4s_1.i();
          var tmp_2;
          if (equals($this.dk_1.mf_1.k(element_0), flaw)) {
            // Inline function 'kotlin.math.abs' call
            var x_0 = $this.ys(element_0).vb_1 - x;
            tmp_2 = Math.abs(x_0) < r * 2.5;
          } else {
            tmp_2 = false;
          }
          if (tmp_2) {
            tmp$ret$6 = true;
            break $l$block_0;
          }
        }
        tmp$ret$6 = false;
      }
      tmp_0 = tmp$ret$6;
    } else {
      tmp_0 = false;
    }
    if (tmp_0)
      continue $l$loop;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = 4.6 / flaw.zf_1.length;
    var tmp0_0 = r * Math.min(0.62, b);
    // Inline function 'kotlin.math.min' call
    var b_0 = ($this.nk_1 - $this.mk_1) * 0.9 / (flaw.zf_1.length * 0.56);
    var size = Math.min(tmp0_0, b_0);
    var half = flaw.zf_1.length * size * 0.28;
    var top = $this.kk_1 + ($this.lk_1 - $this.kk_1) * ($this.gk_1 ? 0.27 : 0.2);
    var tmp_3 = $this.lk_1;
    var tmp0_1 = size * 0.4;
    // Inline function 'kotlin.math.max' call
    var b_1 = $this.gk_1 ? ($this.lk_1 - $this.kk_1) * 0.23 : 0.0;
    var bottom = tmp_3 - Math.max(tmp0_1, b_1);
    var tmp_4;
    if (flaw.equals(Flaw_BOMB_getInstance())) {
      tmp_4 = true;
    } else {
      var tmp0_safe_receiver = getOrNull_0($this.dk_1.kf_1.lc_1, g);
      tmp_4 = !((tmp0_safe_receiver == null ? null : tmp0_safe_receiver.bd_1) == null);
    }
    var behind = tmp_4;
    var tmp_5;
    if (behind) {
      // Inline function 'kotlin.math.max' call
      var a = y - r * 1.12;
      tmp_5 = Math.max(a, top);
    } else {
      // Inline function 'kotlin.math.min' call
      var a_0 = y + r * 1.5;
      tmp_5 = Math.min(a_0, bottom);
    }
    var line = tmp_5;
    // Inline function 'kotlin.collections.map' call
    var this_0 = listOf_0([0.0, 1.0, -1.0, 2.0, -2.0]);
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_2 = this_0.g();
    while (_iterator__ex2g4s_2.h()) {
      var item = _iterator__ex2g4s_2.i();
      var tmp$ret$16 = new Word(within(x, $this.mk_1 + half, $this.nk_1 - half), line + item * size, half, size);
      destination_0.f(tmp$ret$16);
    }
    var words = destination_0;
    // Inline function 'kotlin.takeIf' call
    var this_1 = $this.dk_1.bg();
    var tmp_6;
    if (!(this_1 === g) && $this.dk_1.lf_1.wf()) {
      tmp_6 = this_1;
    } else {
      tmp_6 = null;
    }
    var tmp1_safe_receiver = tmp_6;
    var tmp_7;
    if (tmp1_safe_receiver == null) {
      tmp_7 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.let' call
      var destruct = $this.ys(tmp1_safe_receiver);
      var bx = destruct.b9();
      var by = destruct.c9();
      var br = destruct.yb();
      tmp_7 = new Word(bx, by + br * 0.35, br * 0.8, br * 1.5);
    }
    var star = tmp_7;
    var tmp$ret$23;
    $l$block_3: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s_3 = words.g();
      while (_iterator__ex2g4s_3.h()) {
        var element_1 = _iterator__ex2g4s_3.i();
        var tmp_8;
        var tmp_9;
        var containsUpper = bottom + size * 0.1;
        var containsArg = element_1.us_1;
        if (top <= containsArg ? containsArg <= containsUpper : false) {
          var tmp0_2 = all.a4();
          var tmp$ret$25;
          $l$block_2: {
            // Inline function 'kotlin.collections.none' call
            var tmp_10;
            if (isInterface(tmp0_2, Collection)) {
              tmp_10 = tmp0_2.j();
            } else {
              tmp_10 = false;
            }
            if (tmp_10) {
              tmp$ret$25 = true;
              break $l$block_2;
            }
            var _iterator__ex2g4s_4 = tmp0_2.g();
            while (_iterator__ex2g4s_4.h()) {
              var element_2 = _iterator__ex2g4s_4.i();
              if (element_1.xs(element_2)) {
                tmp$ret$25 = false;
                break $l$block_2;
              }
            }
            tmp$ret$25 = true;
          }
          tmp_9 = tmp$ret$25;
        } else {
          tmp_9 = false;
        }
        if (tmp_9) {
          var tmp_11;
          if (star == null) {
            tmp_11 = null;
          } else {
            // Inline function 'kotlin.let' call
            tmp_11 = element_1.xs(star);
          }
          tmp_8 = !(tmp_11 === true);
        } else {
          tmp_8 = false;
        }
        if (tmp_8) {
          tmp$ret$23 = element_1;
          break $l$block_3;
        }
      }
      tmp$ret$23 = null;
    }
    var tmp2_safe_receiver = tmp$ret$23;
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.collections.set' call
      all.b4(g, tmp2_safe_receiver);
    }
  }
  return all;
}
function sam$kotlin_Comparator$0_4(function_0) {
  this.zs_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_4).c8 = function (a, b) {
  return this.zs_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_4).compare = function (a, b) {
  return this.c8(a, b);
};
protoOf(sam$kotlin_Comparator$0_4).e2 = function () {
  return this.zs_1;
};
protoOf(sam$kotlin_Comparator$0_4).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.e2(), other.e2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_4).hashCode = function () {
  return hashCode_0(this.e2());
};
function Photo$words$lambda(this$0) {
  return function (a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = ensureNotNull(this$0.dk_1.mf_1.k(a)).ag();
    var tmp$ret$2 = ensureNotNull(this$0.dk_1.mf_1.k(b)).ag();
    return compareValues(tmp, tmp$ret$2);
  };
}
function Photo(print, width, height, seen, framed) {
  seen = seen === VOID ? false : seen;
  framed = framed === VOID ? false : framed;
  this.dk_1 = print;
  this.ek_1 = width;
  this.fk_1 = height;
  this.gk_1 = seen;
  var tmp = this;
  // Inline function 'kotlin.takeIf' call
  var this_0 = this.dk_1;
  var tmp_0;
  if (!this.gk_1 && !framed) {
    tmp_0 = this_0;
  } else {
    tmp_0 = null;
  }
  var tmp$ret$0 = tmp_0;
  tmp.hk_1 = at(arrange(this.dk_1.kf_1, this.ek_1, this.fk_1, tmp$ret$0), this.dk_1.kf_1, this.dk_1.lf_1, this.ek_1);
  var tmp_1 = this;
  var tmp0 = get_indices_1(this.dk_1.kf_1.lc_1);
  var tmp2_map_this = this.dk_1;
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(tmp0, 10));
  var inductionVariable = tmp0.ra_1;
  var last = tmp0.sa_1;
  if (inductionVariable <= last)
    do {
      var item = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var p0 = item;
      var tmp$ret$4 = tmp2_map_this.gg(p0);
      destination.f(tmp$ret$4);
    }
     while (!(item === last));
  tmp_1.ik_1 = destination;
  var tmp_2 = this;
  // Inline function 'kotlin.also' call
  var this_1 = canvas(numberToInt(this.ek_1), numberToInt(this.fk_1));
  var pen_0 = pen(this_1);
  if (this.gk_1) {
    studio(pen_0, this.dk_1.jf_1, this.ek_1, this.fk_1, get_hall(this.dk_1.kf_1));
  } else {
    room_0(pen_0, this.dk_1.jf_1, this.ek_1, this.fk_1, VOID, get_hall(this.dk_1.kf_1));
  }
  if (this.dk_1.kf_1.xi().equals(Call_LIFT_getInstance())) {
    trophy(pen_0, this.dk_1.kf_1, this.hk_1, this.ik_1, this.dk_1.lf_1.qf_1 / 60);
  }
  if (this.dk_1.eg() && !this.gk_1) {
    ghost(pen_0, this.dk_1.kf_1, this.hk_1, this.ik_1, 1.0);
  }
  group(pen_0, this.dk_1.kf_1, this.hk_1, this.ik_1, VOID, true);
  var _iterator__ex2g4s = this.dk_1.lf_1.uf_1.g();
  while (_iterator__ex2g4s.h()) {
    var g = _iterator__ex2g4s.i();
    if (get_messy(this.dk_1.kf_1)) {
      // Inline function 'kotlin.let' call
      var destruct = this.ys(g);
      var x = destruct.b9();
      var y = destruct.c9();
      var r = destruct.yb();
      pie(pen_0, x, y, r, 1.0, g);
    } else {
      pigeon(pen_0, new Wings(g, 1.0, -1), this.dk_1.kf_1, 0, this.hk_1, this.ik_1);
    }
  }
  bomber(pen_0, this.dk_1.kf_1, this.dk_1.lf_1, this.ek_1, this.fk_1, this.hk_1);
  tmp_2.jk_1 = this_1;
  this.kk_1 = 0.0;
  this.lk_1 = this.fk_1;
  this.mk_1 = 0.0;
  this.nk_1 = this.ek_1;
  this.ok_1 = false;
  var tmp_3 = this;
  var tmp0_0 = this.dk_1.mf_1;
  var tmp$ret$9;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp_4;
    if (isInterface(tmp0_0, Collection)) {
      tmp_4 = tmp0_0.j();
    } else {
      tmp_4 = false;
    }
    if (tmp_4) {
      tmp$ret$9 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s_0 = tmp0_0.g();
    while (_iterator__ex2g4s_0.h()) {
      var element = _iterator__ex2g4s_0.i();
      if (!equals(element, Flaw_LATE_getInstance())) {
        tmp$ret$9 = false;
        break $l$block_0;
      }
    }
    tmp$ret$9 = true;
  }
  tmp_3.pk_1 = tmp$ret$9;
}
protoOf(Photo).at = function (pen, part) {
  studio(pen, this.dk_1.jf_1, this.ek_1, this.fk_1);
  ghost(pen, this.dk_1.kf_1, this.hk_1, this.ik_1, part);
  group(pen, this.dk_1.kf_1, this.hk_1, this.ik_1);
};
protoOf(Photo).ys = function (guest) {
  var tmp0 = this.hk_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element.fo_1 === guest) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  var tmp0_elvis_lhs = tmp$ret$0;
  return spot_0(this.dk_1.kf_1, tmp0_elvis_lhs == null ? bombPlace(this.dk_1.kf_1, this.dk_1.lf_1, this.ek_1, this.fk_1, this.hk_1) : tmp0_elvis_lhs, this.dk_1.gg(guest));
};
protoOf(Photo).bt = function (pen, aim, w, h) {
  var _destruct__k2r9zo = this.ys(aim.ps_1);
  var x = _destruct__k2r9zo.b9();
  var y = _destruct__k2r9zo.c9();
  var r = _destruct__k2r9zo.yb();
  var k = aim.qs_1;
  // Inline function 'kotlin.math.min' call
  var tmp$ret$0 = Math.min(w, h);
  var big = 1 + k * coerceAtLeast_0(tmp$ret$0 * aim.rs_1 / r - 1, aim.ss_1 - 1);
  pen.translate(w / 2, h * 0.46);
  pen.scale(big, big);
  var ax = within(x * k + this.ek_1 / 2 * (1 - k), w / 2 / big, this.ek_1 - w / 2 / big);
  var ay = within(y * k + this.fk_1 * 0.46 * (1 - k), h * 0.46 / big, this.fk_1 - h * 0.54 / big);
  pen.translate(-ax, -ay);
  this.kk_1 = ay - h * 0.46 / big;
  this.lk_1 = ay + h * 0.54 / big;
  this.mk_1 = ax - w / 2 / big;
  this.nk_1 = ax + w / 2 / big;
  this.ok_1 = k > 0.5;
};
protoOf(Photo).ct = function (pen, aim, w, h, $super) {
  w = w === VOID ? this.ek_1 : w;
  h = h === VOID ? this.fk_1 : h;
  var tmp;
  if ($super === VOID) {
    this.bt(pen, aim, w, h);
    tmp = Unit_instance;
  } else {
    tmp = $super.bt.call(this, pen, aim, w, h);
  }
  return tmp;
};
protoOf(Photo).qk = function (pen, guest, part) {
  var tmp0_elvis_lhs = this.dk_1.mf_1.k(guest);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var flaw = tmp;
  if (part <= 0)
    return Unit_instance;
  if (this.pk_1) {
    var tmp0 = this.ek_1;
    // Inline function 'kotlin.math.min' call
    var b = this.fk_1;
    var size = Math.min(tmp0, b) * 0.2;
    if (guest > 0)
      return Unit_instance;
    ring(pen, this.ek_1 / 2, this.fk_1 * 0.45, size, part, 0.0, '#ff3b4e');
    var tmp_0;
    if (part > 0.7) {
      words_0(pen, 'nobody!', this.ek_1 / 2, this.fk_1 * 0.45 + size * 0.2, size * 0.5, '#ff3b4e', '#ffffff', -0.08);
      tmp_0 = Unit_instance;
    } else {
      tmp_0 = Unit_instance;
    }
    return tmp_0;
  }
  var _destruct__k2r9zo = this.ys(guest);
  var at = _destruct__k2r9zo.b9();
  var y = _destruct__k2r9zo.c9();
  var r = _destruct__k2r9zo.yb();
  var x = flaw.equals(Flaw_LATE_getInstance()) ? within(at, r * 0.55, this.ek_1 - r * 0.55) : at;
  ring(pen, x, y, r, part, guest * 1.7, '#ff3b4e');
  if (part > 0.7) {
    var tmp1_safe_receiver = words(this, this.ok_1 ? listOf(guest) : toList(get_indices_1(this.dk_1.mf_1))).s1(guest);
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      words_0(pen, flaw.zf_1, tmp1_safe_receiver.ts_1, tmp1_safe_receiver.us_1, tmp1_safe_receiver.ws_1, '#ff3b4e', '#ffffff', -0.08);
    }
  }
};
function get_wall(_this__u8e3s4) {
  return wall(_this__u8e3s4.jf_1, get_hall(_this__u8e3s4.kf_1));
}
function within(x, from, to) {
  // Inline function 'kotlin.math.min' call
  // Inline function 'kotlin.math.max' call
  var b = Math.min(to, x);
  return Math.max(from, b);
}
function words_0(_this__u8e3s4, text, x, y, size, color, rim, turn, align) {
  turn = turn === VOID ? 0.0 : turn;
  var tmp;
  if (align === VOID) {
    // Inline function 'org.w3c.dom.CENTER' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = 'center';
  } else {
    tmp = align;
  }
  align = tmp;
  _this__u8e3s4.save();
  _this__u8e3s4.translate(x, y);
  _this__u8e3s4.rotate(turn);
  _this__u8e3s4.font = '' + size + "px 'Lilita One'";
  _this__u8e3s4.textAlign = align;
  // Inline function 'org.w3c.dom.ROUND' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  _this__u8e3s4.lineJoin = 'round';
  _this__u8e3s4.lineWidth = size * 0.28;
  _this__u8e3s4.strokeStyle = rim;
  _this__u8e3s4.strokeText(text, 0.0, 0.0);
  _this__u8e3s4.fillStyle = color;
  _this__u8e3s4.fillText(text, 0.0, 0.0);
  _this__u8e3s4.restore();
}
function star(_this__u8e3s4, x, y, r, turn) {
  turn = turn === VOID ? 0.0 : turn;
  // Inline function 'blink.web.at' call
  _this__u8e3s4.save();
  _this__u8e3s4.translate(x, y);
  if (!(1.0 === 1.0)) {
    _this__u8e3s4.scale(1.0, 1.0);
  }
  _this__u8e3s4.rotate(turn);
  _this__u8e3s4.beginPath();
  var inductionVariable = 0;
  if (inductionVariable < 10)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var q = (i % 2 | 0) === 0 ? r : r * 0.48;
      var a = -3.141592653589793 / 2 + i * 3.141592653589793 / 5;
      if (i === 0) {
        // Inline function 'kotlin.math.cos' call
        var tmp = Math.cos(a) * q;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$3 = Math.sin(a);
        _this__u8e3s4.moveTo(tmp, tmp$ret$3 * q);
      } else {
        // Inline function 'kotlin.math.cos' call
        var tmp_0 = Math.cos(a) * q;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$5 = Math.sin(a);
        _this__u8e3s4.lineTo(tmp_0, tmp$ret$5 * q);
      }
    }
     while (inductionVariable < 10);
  _this__u8e3s4.closePath();
  _this__u8e3s4.fillStyle = '#ffd23f';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  // Inline function 'kotlin.math.max' call
  var b = r * 0.13;
  _this__u8e3s4.lineWidth = Math.max(2.0, b);
  _this__u8e3s4.stroke();
  _this__u8e3s4.restore();
  return Unit_instance;
}
function card(_this__u8e3s4, photo, x, y, turn, aim) {
  aim = aim === VOID ? null : aim;
  // Inline function 'blink.web.at' call
  _this__u8e3s4.save();
  _this__u8e3s4.translate(x, y);
  if (!(1.0 === 1.0)) {
    _this__u8e3s4.scale(1.0, 1.0);
  }
  _this__u8e3s4.rotate(turn);
  var rim = photo.ek_1 * 0.03;
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = 'rgba(33,26,56,.22)';
  _this__u8e3s4.beginPath();
  _this__u8e3s4.rect(-photo.ek_1 / 2 - rim + 5, -photo.fk_1 / 2 - rim + 9, photo.ek_1 + rim * 2, photo.fk_1 + rim * 2);
  _this__u8e3s4.fill();
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = '#ffffff';
  _this__u8e3s4.beginPath();
  _this__u8e3s4.rect(-photo.ek_1 / 2 - rim, -photo.fk_1 / 2 - rim, photo.ek_1 + rim * 2, photo.fk_1 + rim * 2);
  _this__u8e3s4.fill();
  _this__u8e3s4.translate(-photo.ek_1 / 2, -photo.fk_1 / 2);
  _this__u8e3s4.beginPath();
  _this__u8e3s4.rect(0.0, 0.0, photo.ek_1, photo.fk_1);
  _this__u8e3s4.clip();
  if (aim == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    // Inline function 'blink.web.fill' call
    _this__u8e3s4.fillStyle = get_wall(photo.dk_1);
    _this__u8e3s4.beginPath();
    _this__u8e3s4.rect(0.0, 0.0, photo.ek_1, photo.fk_1);
    _this__u8e3s4.fill();
    photo.ct(_this__u8e3s4, aim);
  }
  _this__u8e3s4.drawImage(photo.jk_1, 0.0, 0.0);
  if (!(aim == null)) {
    photo.qk(_this__u8e3s4, aim.ps_1, 1.0);
  }
  _this__u8e3s4.restore();
  return Unit_instance;
}
function hero(round, width, height) {
  var c = canvas(numberToInt(width), numberToInt(height));
  var pen_0 = pen(c);
  var tmp0_elvis_lhs = round.kh();
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return c;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var print = tmp;
  var worst = print.pf_1;
  var near = !(worst == null) && !equals(print.mf_1.k(worst), Flaw_LATE_getInstance());
  // Inline function 'kotlin.let' call
  var it = window;
  var shape = it.innerWidth / it.innerHeight;
  var tmp_0;
  if (near) {
    // Inline function 'kotlin.math.max' call
    var b = height * shape;
    var tmp_1 = Math.max(width, b);
    // Inline function 'kotlin.math.max' call
    var b_0 = width / shape;
    var tmp$ret$3 = Math.max(height, b_0);
    tmp_0 = new Photo(print, tmp_1, tmp$ret$3, VOID, true);
  } else {
    tmp_0 = new Photo(print, width, height);
  }
  var photo = tmp_0;
  // Inline function 'blink.web.fill' call
  pen_0.fillStyle = get_wall(print);
  pen_0.beginPath();
  pen_0.rect(0.0, 0.0, width, height);
  pen_0.fill();
  if (near) {
    photo.bt(pen_0, new Aim(worst, 1.0, 0.25, 1.0), width, height);
  }
  pen_0.drawImage(photo.jk_1, 0.0, 0.0);
  if (!(worst == null)) {
    photo.qk(pen_0, worst, 1.0);
  }
  return c;
}
function poster(round) {
  var w = 1080.0;
  var h = 1350.0;
  var c = canvas(numberToInt(w), numberToInt(h));
  var pen_0 = pen(c);
  // Inline function 'blink.web.fill' call
  pen_0.fillStyle = '#ffe9c9';
  pen_0.beginPath();
  pen_0.rect(0.0, 0.0, w, h);
  pen_0.fill();
  var main = round.kh();
  if (!(main == null)) {
    // Inline function 'blink.web.at' call
    var x = w / 2;
    pen_0.save();
    pen_0.translate(x, 492.0);
    if (!(1.0 === 1.0)) {
      pen_0.scale(1.0, 1.0);
    }
    var photo = new Photo(main, 940.0, 640.0);
    var tmp = -0.02;
    var tmp0_safe_receiver = main.pf_1;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_0 = new Aim(tmp0_safe_receiver, 1.0, 0.27);
    }
    card(pen_0, photo, 0.0, 0.0, tmp, tmp_0);
    pen_0.restore();
  }
  words_0(pen_0, 'Nobody Blink!', w / 2, 122.0, 104.0, '#ffffff', '#211a38', -0.025);
  var iterator = round.lh().g();
  var index = 0;
  while (iterator.h()) {
    var n = index;
    index = index + 1 | 0;
    var print = iterator.i();
    var x_0 = w / 2 + ((n % 3 | 0) - 1 | 0) * 326.0;
    var y = 958.0 + imul_0(n / 3 | 0, 196);
    card(pen_0, new Photo(print, 296.0, 166.0), x_0, y, (n % 2 | 0) === 0 ? -0.02 : 0.022);
    if (print.of_1) {
      star(pen_0, x_0 + 140, y - 76, 24.0, 0.2);
    }
  }
  var me = look(round.qg_1).yd(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, number(round.qg_1));
  var tmp0 = 236 / (me.ld_1 + 40);
  // Inline function 'kotlin.math.min' call
  var b = 200 / (me.nd_1 * 2.4);
  // Inline function 'blink.web.at' call
  var scale = Math.min(tmp0, b);
  pen_0.save();
  pen_0.translate(138.0, 1336.0);
  if (!(scale === 1.0)) {
    pen_0.scale(scale, scale);
  }
  figure(pen_0, me, act(new Manner(null, 0.0, 0.1, 9.0, 0.3), 3.0, 1.0), null);
  pen_0.restore();
  var tmp_1 = '\u2605 ' + round.ng_1;
  var tmp_2 = w - 64;
  // Inline function 'org.w3c.dom.RIGHT' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  words_0(pen_0, tmp_1, tmp_2, 1262.0, 62.0, '#ffd23f', '#211a38', VOID, 'right');
  var tmp_3 = 'Taken by ' + name(round.qg_1);
  var tmp_4;
  // Inline function 'kotlin.text.isEmpty' call
  var this_0 = round.rg_1;
  if (charSequenceLength(this_0) === 0) {
    tmp_4 = '';
  } else {
    tmp_4 = ', ' + round.rg_1;
  }
  var by = tmp_3 + tmp_4;
  pen_0.fillStyle = '#211a38';
  pen_0.font = '700 30px Figtree';
  // Inline function 'org.w3c.dom.RIGHT' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  pen_0.textAlign = 'right';
  pen_0.fillText(by, w - 70, 1308.0);
  return c;
}
function crowd(people, event, width, height) {
  var c = canvas(numberToInt(width), numberToInt(height));
  var pen_0 = pen(c);
  room_0(pen_0, 5, width, height);
  if (people.j())
    return c;
  // Inline function 'kotlin.text.ifEmpty' call
  var tmp;
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(event) === 0) {
    tmp = 'Everybody today';
  } else {
    tmp = event;
  }
  var title = tmp;
  var tmp0 = height * 0.085;
  // Inline function 'kotlin.math.min' call
  var b = width * 0.88 / (title.length * 0.54);
  var letters = Math.min(tmp0, b);
  var tmp0_0 = numberRangeToNumber(1, people.l());
  var tmp$ret$4;
  $l$block: {
    // Inline function 'kotlin.collections.maxBy' call
    var iterator = tmp0_0.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var maxElem = iterator.i();
    if (!iterator.h()) {
      tmp$ret$4 = maxElem;
      break $l$block;
    }
    var p0 = maxElem;
    var maxValue = crowd$size(width, people, height, letters, p0);
    do {
      var e = iterator.i();
      var v = crowd$size(width, people, height, letters, e);
      if (compareTo(maxValue, v) < 0) {
        maxElem = e;
        maxValue = v;
      }
    }
     while (iterator.h());
    tmp$ret$4 = maxElem;
  }
  var rows = tmp$ret$4;
  var scale = crowd$size(width, people, height, letters, rows);
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$_0(rows);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < rows)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.collections.sortedBy' call
      // Inline function 'kotlin.comparisons.compareBy' call
      var tmp_0 = crowd$lambda;
      var tmp$ret$13 = new sam$kotlin_Comparator$0_5(tmp_0);
      // Inline function 'kotlin.let' call
      var it = sortedWith(people, tmp$ret$13);
      var tmp$ret$11 = it.n1(imul_0(it.l(), index) / rows | 0, imul_0(it.l(), index + 1 | 0) / rows | 0);
      list.f(tmp$ret$11);
    }
     while (inductionVariable < rows);
  var lines = list;
  var inductionVariable_0 = rows - 1 | 0;
  if (0 <= inductionVariable_0)
    do {
      var r = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + -1 | 0;
      var line = lines.k(r);
      var iterator_0 = line.g();
      var index_0 = 0;
      while (iterator_0.h()) {
        var i = index_0;
        index_0 = index_0 + 1 | 0;
        var seed = iterator_0.i();
        var face = act(new Manner(null, 0.2, 0.3, 1.4, (new Rng(seed)).ae()), 5.0, (new Rng(seed + 5 | 0)).ae() < 0.16 ? 2.7 : 1.2);
        var x = width / 2 + (i - (line.l() - 1 | 0) / 2.0 + ((r % 2 | 0) === 1 ? 0.25 : -0.25)) * 142 * scale;
        // Inline function 'blink.web.at' call
        var y = height * 0.88 - imul_0(r, 104) * scale;
        pen_0.save();
        pen_0.translate(x, y);
        if (!(scale === 1.0)) {
          pen_0.scale(scale, scale);
        }
        figure(pen_0, look(seed), face, null);
        pen_0.restore();
      }
    }
     while (0 <= inductionVariable_0);
  words_0(pen_0, title, width / 2, height * 0.03 + letters, letters, '#ffffff', '#211a38', -0.015);
  return c;
}
function sam$kotlin_Comparator$0_5(function_0) {
  this.dt_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_5).c8 = function (a, b) {
  return this.dt_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_5).compare = function (a, b) {
  return this.c8(a, b);
};
protoOf(sam$kotlin_Comparator$0_5).e2 = function () {
  return this.dt_1;
};
protoOf(sam$kotlin_Comparator$0_5).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.e2(), other.e2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_5).hashCode = function () {
  return hashCode_0(this.e2());
};
function crowd$size($width, $people, $height, letters, rows) {
  var tmp = $width * 0.94;
  // Inline function 'kotlin.math.ceil' call
  var x = $people.l() / rows;
  var tmp0 = tmp / (Math.ceil(x) * 142 + 70);
  // Inline function 'kotlin.math.min' call
  var b = ($height * 0.85 - letters * 1.7) / (rows * 104.0 + 230);
  return Math.min(tmp0, b);
}
function crowd$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = look(a).ld_1;
  var tmp$ret$2 = look(b).ld_1;
  return compareValues(tmp, tmp$ret$2);
}
function find(id) {
  var tmp = document.getElementById(id);
  return tmp instanceof HTMLElement ? tmp : THROW_CCE();
}
function resize($this) {
  // Inline function 'kotlin.math.min' call
  var a = window.devicePixelRatio;
  var dense = Math.min(a, 2.0);
  var w = window.innerWidth * dense;
  var h = window.innerHeight * dense;
  if ($this.gq_1.width === numberToInt(w) && $this.gq_1.height === numberToInt(h))
    return Unit_instance;
  $this.gq_1.width = numberToInt(w);
  $this.gq_1.height = numberToInt(h);
  $this.mq_1 = null;
  $this.kq_1 = null;
}
function touched($this) {
  var tmp = $this.dq_1.zl_1;
  var tmp0_safe_receiver = tmp instanceof Someone ? tmp : null;
  var tmp_0;
  if (tmp0_safe_receiver == null) {
    tmp_0 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_0 = $this.dq_1.ro().lc_1.k(tmp0_safe_receiver.lj_1);
  }
  var who = tmp_0;
  switch ($this.dq_1.am_1.v1_1) {
    case 1:
      if (get_giant($this.dq_1.ro()) && equals(ensureNotNull(who).ad_1.rc_1, Habit_GUM_getInstance())) {
        $this.fq_1.ks(Noise_POP_getInstance(), who.zc_1, 1.0);
      }

      $this.fq_1.ks(get_answer(ensureNotNull(who).ad_1), who.zc_1, 1.0);
      break;
    case 2:
      if (get_giant($this.dq_1.ro())) {
        $this.fq_1.ft(ensureNotNull(who).zc_1, $this.dq_1.qo().mj(0));
      } else {
        $this.fq_1.et(ensureNotNull(who).zc_1);
      }

      break;
    case 3:
    case 4:
      if ($this.dq_1.am_1.equals(Touch_CROSS_getInstance())) {
        $this.fq_1.gt(ensureNotNull(who).zc_1);
      } else {
        $this.fq_1.et(ensureNotNull(who).zc_1);
      }

      var word = $this.dq_1.am_1.equals(Touch_CROSS_getInstance()) ? 'hey!' : "I'm fine!";
      var tmp_1 = $this.dq_1.zl_1;
      var g = (tmp_1 instanceof Someone ? tmp_1 : THROW_CCE()).lj_1;
      var tmp0 = $this.vq_1;
      var tmp$ret$2;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s = tmp0.g();
        while (_iterator__ex2g4s.h()) {
          var element = _iterator__ex2g4s.i();
          if (element.fo_1 === g) {
            tmp$ret$2 = element;
            break $l$block;
          }
        }
        tmp$ret$2 = null;
      }

      var tmp2_safe_receiver = tmp$ret$2;
      if (tmp2_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.let' call
        var destruct = spot_0($this.dq_1.ro(), tmp2_safe_receiver, $this.xq_1.k(g));
        var x = destruct.b9();
        var y = destruct.c9();
        var r = destruct.yb();
        var tmp0_0 = $this.nr_1;
        // Inline function 'kotlin.collections.plusAssign' call
        var element_0 = new Word_0(word, x + r * 0.9, y - r * 0.9, $this.rq_1);
        tmp0_0.f(element_0);
      }

      break;
    case 5:
      if (get_messy($this.dq_1.ro())) {
        $this.fq_1.it(4);
      } else {
        $this.fq_1.ht();
      }

      break;
    case 6:
      $this.fq_1.jt();
      break;
    case 7:
      $this.yq_1 = true;
      $this.fq_1.kt();
      break;
    case 8:
      $this.fq_1.jt();
      break;
    case 0:
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
}
function parade($this) {
  var tmp0_safe_receiver = $this.uq_1;
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_0;
    if (tmp0_safe_receiver.width === $this.gq_1.width && tmp0_safe_receiver.height === $this.gq_1.height) {
      tmp_0 = tmp0_safe_receiver;
    } else {
      tmp_0 = null;
    }
    tmp = tmp_0;
  }
  var tmp1_elvis_lhs = tmp;
  var tmp_1;
  if (tmp1_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = crowd($this.eq_1.bo(), $this.eq_1.un(), $this.iq_1, $this.jq_1);
    $this.uq_1 = this_0;
    tmp_1 = this_0;
  } else {
    tmp_1 = tmp1_elvis_lhs;
  }
  var all = tmp_1;
  $this.hq_1.drawImage(all, 0.0, 0.0);
}
function live($this) {
  var scene = $this.dq_1.qo();
  var shot = scene.vi();
  $this.zq_1.v2();
  if (!$this.dq_1.hl_1.equals(Phase_TITLE_getInstance()))
    $this.uq_1 = null;
  var tmp = $this;
  // Inline function 'kotlin.collections.map' call
  var this_0 = get_indices_1($this.dq_1.ro().lc_1);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.ra_1;
  var last = this_0.sa_1;
  if (inductionVariable <= last)
    do {
      var item = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var g = item;
      // Inline function 'kotlin.also' call
      var this_1 = face($this.dq_1.ro(), g, shot);
      if (!(shot.rf_1.k(g) === (scene.vh_1 - scene.bi_1[g] | 0))) {
        ouch(this_1, (scene.vh_1 - scene.bi_1[g] | 0) / 60);
      }
      var containsArg = scene.mj(g);
      if (0.01 <= containsArg ? containsArg <= 0.99 : false) {
        stir($this, this_1, $this.dq_1.ro().lc_1.k(g).ad_1.rc_1, scene.mj(g));
      }
      // Inline function 'kotlin.collections.contains' call
      // Inline function 'kotlin.collections.containsKey' call
      var this_2 = $this.dr_1;
      if ((isInterface(this_2, KtMap) ? this_2 : THROW_CCE()).q1(g)) {
        dangle($this, this_1);
      }
      destination.f(this_1);
    }
     while (!(item === last));
  tmp.xq_1 = destination;
  var tmp_0 = $this;
  // Inline function 'kotlin.collections.map' call
  var this_3 = at($this.lq_1, $this.dq_1.ro(), shot, $this.iq_1);
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
  var _iterator__ex2g4s = this_3.g();
  while (_iterator__ex2g4s.h()) {
    var item_0 = _iterator__ex2g4s.i();
    var tmp$ret$9 = moved($this, item_0);
    destination_0.f(tmp$ret$9);
  }
  tmp_0.vq_1 = destination_0;
  $this.wq_1 = $this.dq_1.ro();
  var dark_0 = $this.dq_1.hl_1.equals(Phase_POSE_getInstance()) && dark($this.dq_1.ro(), scene.vh_1);
  if (dark_0) {
    // Inline function 'blink.web.fill' call
    var this_4 = $this.hq_1;
    this_4.fillStyle = '#15102a';
    this_4.beginPath();
    this_4.rect(0.0, 0.0, $this.iq_1, $this.jq_1);
    this_4.fill();
  } else {
    studio($this.hq_1, $this.dq_1.kl_1, $this.iq_1, $this.jq_1, get_hall($this.dq_1.ro()));
  }
  var late = 1 - ease($this.rq_1 - $this.pq_1, 0.0, 0.4);
  $this.hq_1.save();
  if ($this.dq_1.kl_1 > 0 && late > 0) {
    $this.hq_1.translate($this.iq_1 * late * late, 0.0);
  }
  if ($this.dq_1.hl_1.equals(Phase_POSE_getInstance())) {
    var _iterator__ex2g4s_0 = $this.lq_1.g();
    while (_iterator__ex2g4s_0.h()) {
      var p = _iterator__ex2g4s_0.i();
      if (missing($this.dq_1.ro(), p.fo_1, shot)) {
        gap($this.hq_1, p, $this.dq_1.ro().lc_1.k(p.fo_1).zc_1.nd_1 * 0.9);
      }
    }
  }
  if ($this.dq_1.ro().xi().equals(Call_LIFT_getInstance())) {
    trophy($this.hq_1, $this.dq_1.ro(), $this.vq_1, $this.xq_1, $this.rq_1);
  }
  group($this.hq_1, $this.dq_1.ro(), $this.vq_1, $this.xq_1, dark_0, VOID, !$this.or_1);
  var _iterator__ex2g4s_1 = $this.vq_1.g();
  while (_iterator__ex2g4s_1.h()) {
    var p_0 = _iterator__ex2g4s_1.i();
    if (equals(scene.rh_1.lc_1.k(p_0.fo_1).ad_1.rc_1, Habit_BLINK_getInstance()) && scene.vh_1 >= 24 && $this.xq_1.k(p_0.fo_1).fe(Dial_LID_L_getInstance()) > 0.8) {
      // Inline function 'kotlin.let' call
      var destruct = spot_0($this.dq_1.ro(), p_0, $this.xq_1.k(p_0.fo_1));
      var x = destruct.b9();
      var y = destruct.c9();
      var r = destruct.yb();
      var tmp_1;
      if (get_giant($this.dq_1.ro())) {
        tmp_1 = 3;
      } else {
        // Inline function 'kotlin.comparisons.maxOf' call
        var b = $this.dq_1.ro().lc_1.k(p_0.fo_1).cd_1 - numberToInt(scene.mj(p_0.fo_1) * $this.dq_1.ro().lc_1.k(p_0.fo_1).cd_1 + 0.5) | 0;
        tmp_1 = Math.max(1, b);
      }
      zzz($this.hq_1, x, y, r, tmp_1, $this.rq_1);
    }
  }
  if ($this.or_1 && !dark_0) {
    // Inline function 'kotlin.collections.maxOf' call
    var iterator = $this.vq_1.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var maxValue = iterator.i().ho_1;
    while (iterator.h()) {
      var v = iterator.i().ho_1;
      // Inline function 'kotlin.comparisons.maxOf' call
      var a = maxValue;
      maxValue = Math.max(a, v);
    }
    // Inline function 'kotlin.let' call
    var front = maxValue;
    var _iterator__ex2g4s_2 = $this.vq_1.g();
    while (_iterator__ex2g4s_2.h()) {
      var p_1 = _iterator__ex2g4s_2.i();
      // Inline function 'kotlin.let' call
      var destruct_0 = spot_0($this.dq_1.ro(), p_1, $this.xq_1.k(p_1.fo_1));
      var x_0 = destruct_0.b9();
      var y_0 = destruct_0.c9();
      var r_0 = destruct_0.yb();
      key($this.hq_1, p_1, x_0, y_0, r_0, hidden($this, p_1), p_1.ho_1 < front - 40 * p_1.io_1, $this.pr_1 && p_1.ko_1 === ($this.qr_1 + 1 | 0));
    }
  }
  $this.hq_1.restore();
  if (get_messy($this.dq_1.ro())) {
    var _iterator__ex2g4s_3 = $this.vq_1.g();
    while (_iterator__ex2g4s_3.h()) {
      var p_2 = _iterator__ex2g4s_3.i();
      // Inline function 'kotlin.let' call
      var left = scene.ij(p_2.fo_1);
      if (left > 0) {
        // Inline function 'kotlin.let' call
        var destruct_1 = spot_0($this.dq_1.ro(), p_2, $this.xq_1.k(p_2.fo_1));
        var x_1 = destruct_1.b9();
        var y_1 = destruct_1.c9();
        var r_1 = destruct_1.yb();
        pie($this.hq_1, x_1, y_1, r_1, left, p_2.fo_1);
      }
    }
  } else {
    var _iterator__ex2g4s_4 = scene.gj().g();
    while (_iterator__ex2g4s_4.h()) {
      var w = _iterator__ex2g4s_4.i();
      pigeon($this.hq_1, w, $this.dq_1.ro(), scene.vh_1, $this.vq_1, $this.xq_1);
    }
  }
  focus_0($this, scene, shot);
  if ($this.dq_1.hl_1.equals(Phase_POSE_getInstance()) && equals($this.dq_1.ro().qc_1, Special_REUNION_getInstance())) {
    tag($this);
  }
  var down = (numberToInt(($this.rq_1 - $this.ir_1.ot_1) * 60) + 90 | 0) - 14 | 0;
  var tmp0_safe_receiver = $this.jr_1;
  var tmp_2;
  if (tmp0_safe_receiver == null) {
    tmp_2 = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_3;
    if (0 <= down ? down < 90 : false) {
      tmp_3 = tmp0_safe_receiver;
    } else {
      tmp_3 = null;
    }
    tmp_2 = tmp_3;
  }
  var tmp1_safe_receiver = tmp_2;
  if (tmp1_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    bomber($this.hq_1, $this.dq_1.ro(), tmp1_safe_receiver.uj((tmp1_safe_receiver.qf_1 - tmp1_safe_receiver.tf_1 | 0) + down | 0, VOID, VOID, down), $this.iq_1, $this.jq_1, $this.vq_1, dark_0);
  }
  bomber($this.hq_1, $this.dq_1.ro(), shot, $this.iq_1, $this.jq_1, $this.vq_1, dark_0);
  $this.kr_1 = shot;
  if (shot.wf()) {
    intruder($this, scene, shot);
  }
  var tmp_4;
  var tmp_5;
  var tmp_6;
  if ($this.or_1) {
    var containsUpper = $this.vq_1.l() - 1 | 0;
    var containsArg_0 = $this.qr_1;
    tmp_6 = 0 <= containsArg_0 ? containsArg_0 <= containsUpper : false;
  } else {
    tmp_6 = false;
  }
  if (tmp_6) {
    tmp_5 = $this.pr_1;
  } else {
    tmp_5 = false;
  }
  if (tmp_5) {
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_0 = $this.vq_1.g();
    if (!iterator_0.h())
      throw NoSuchElementException_init_$Create$();
    var maxValue_0 = iterator_0.i().ho_1;
    while (iterator_0.h()) {
      var v_0 = iterator_0.i().ho_1;
      // Inline function 'kotlin.comparisons.maxOf' call
      var a_0 = maxValue_0;
      maxValue_0 = Math.max(a_0, v_0);
    }
    var tmp_7 = maxValue_0;
    // Inline function 'kotlin.collections.minOf' call
    var iterator_1 = $this.vq_1.g();
    if (!iterator_1.h())
      throw NoSuchElementException_init_$Create$();
    var minValue = iterator_1.i().ho_1;
    while (iterator_1.h()) {
      var v_1 = iterator_1.i().ho_1;
      // Inline function 'kotlin.comparisons.minOf' call
      var a_1 = minValue;
      minValue = Math.min(a_1, v_1);
    }
    tmp_4 = tmp_7 - minValue < 40 * $this.vq_1.k(0).io_1;
  } else {
    tmp_4 = false;
  }
  if (tmp_4) {
    var tmp0 = $this.vq_1;
    var tmp$ret$39;
    $l$block: {
      // Inline function 'kotlin.collections.first' call
      var _iterator__ex2g4s_5 = tmp0.g();
      while (_iterator__ex2g4s_5.h()) {
        var element = _iterator__ex2g4s_5.i();
        if (element.ko_1 === ($this.qr_1 + 1 | 0)) {
          tmp$ret$39 = element;
          break $l$block;
        }
      }
      throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
    }
    // Inline function 'kotlin.let' call
    var p_3 = tmp$ret$39;
    // Inline function 'kotlin.let' call
    var destruct_2 = spot_0($this.dq_1.ro(), p_3, $this.xq_1.k(p_3.fo_1));
    var x_2 = destruct_2.b9();
    var y_2 = destruct_2.c9();
    var r_2 = destruct_2.yb();
    var tmp0_0 = y_2 - r_2 * 1.5;
    // Inline function 'kotlin.math.max' call
    var b_0 = roof($this, x_2, r_2) + 50 * p_3.io_1;
    var tmp$ret$45 = Math.max(tmp0_0, b_0);
    arrow($this.hq_1, x_2, tmp$ret$45, p_3.io_1);
  }
  var _iterator__ex2g4s_6 = $this.mr_1.g();
  while (_iterator__ex2g4s_6.h()) {
    var p_4 = _iterator__ex2g4s_6.i();
    var tmp0_1 = $this.iq_1;
    // Inline function 'kotlin.math.min' call
    var b_1 = $this.jq_1;
    var tmp$ret$46 = Math.min(tmp0_1, b_1);
    pow($this.hq_1, p_4.pt_1, p_4.qt_1, tmp$ret$46 / 720, $this.rq_1 - p_4.rt_1);
  }
  removeAll($this.mr_1, Screen$live$lambda($this));
  guide($this, scene, shot);
  if ($this.dq_1.hl_1.equals(Phase_POSE_getInstance())) {
    remarks($this, scene, shot);
  }
  var _iterator__ex2g4s_7 = $this.nr_1.g();
  while (_iterator__ex2g4s_7.h()) {
    var w_0 = _iterator__ex2g4s_7.i();
    if ($this.rq_1 - w_0.vt_1 < w_0.wt_1) {
      // Inline function 'kotlin.let' call
      var t = $this.rq_1 - w_0.vt_1;
      var tmp_8 = within_0($this, w_0);
      var tmp_9 = 60 * t;
      var tmp0_2 = $this.iq_1;
      // Inline function 'kotlin.math.min' call
      var b_2 = $this.jq_1;
      var tmp$ret$49 = Math.min(tmp0_2, b_2);
      var tmp0_3 = w_0.ut_1 - tmp_9 * tmp$ret$49 / 720;
      var tmp_10 = roof($this, w_0.tt_1, 50.0);
      var tmp0_4 = $this.iq_1;
      // Inline function 'kotlin.math.min' call
      var b_3 = $this.jq_1;
      // Inline function 'kotlin.math.max' call
      var b_4 = tmp_10 + 40 * Math.min(tmp0_4, b_3) / 720;
      var tmp_11 = Math.max(tmp0_3, b_4);
      var tmp_12 = 44 * ease(t, 0.0, 0.1);
      var tmp0_5 = $this.iq_1;
      // Inline function 'kotlin.math.min' call
      var b_5 = $this.jq_1;
      var tmp$ret$52 = Math.min(tmp0_5, b_5);
      words_0($this.hq_1, w_0.st_1, tmp_8, tmp_11, tmp_12 * tmp$ret$52 / 720, '#ff3b4e', '#ffffff', -0.12);
    }
  }
  removeAll($this.nr_1, Screen$live$lambda_0($this));
}
function within_0($this, w) {
  var tmp = imul_0(w.st_1.length, 13);
  var tmp0 = $this.iq_1;
  // Inline function 'kotlin.math.min' call
  var b = $this.jq_1;
  // Inline function 'kotlin.let' call
  var it = tmp * Math.min(tmp0, b) / 720;
  // Inline function 'kotlin.math.max' call
  var b_0 = $this.iq_1 - it;
  var tmp$ret$3 = Math.max(it, b_0);
  return coerceIn(w.tt_1, it, tmp$ret$3);
}
function intruder($this, scene, shot) {
  var _destruct__k2r9zo = spot_0($this.dq_1.ro(), bombPlace($this.dq_1.ro(), shot, $this.iq_1, $this.jq_1, $this.vq_1), bombFace(shot));
  var x = _destruct__k2r9zo.b9();
  var y = _destruct__k2r9zo.c9();
  var r = _destruct__k2r9zo.yb();
  $this.hr_1 = new Lurk(x, y, r, $this.rq_1);
  if (scene.ui() > 0 && scene.oi_1 && !scene.mi_1 && scene.ri_1 < 2) {
    // Inline function 'kotlin.takeIf' call
    var this_0 = '' + scene.ui() + ' more!';
    var tmp;
    if (scene.ui() < 2) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    var tmp0_elvis_lhs = tmp;
    label($this, tmp0_elvis_lhs == null ? '2 pokes!' : tmp0_elvis_lhs, x, y - r * 1.5, r * 0.5, '#ff8a1f', -0.06);
  }
  if (!scene.oi_1) {
    var tmp_0 = coerceIn(x, r * 1.4, $this.iq_1 - r * 1.4);
    var tmp0 = y + r * 1.6;
    // Inline function 'kotlin.math.min' call
    var b = floor($this, r * 0.5);
    var tmp$ret$2 = Math.min(tmp0, b);
    label($this, 'stranger!', tmp_0, tmp$ret$2, r * 0.5, '#ff3b4e', -0.06);
  }
  if (!$this.yq_1 && $this.dq_1.hl_1.equals(Phase_POSE_getInstance()) && scene.cj() > 28 && !scene.ni_1) {
    // Inline function 'kotlin.let' call
    var off = $this.rq_1 * 3 % 1 < 0.4 ? 0.0 : 0.16;
    finger($this.hq_1, x + r * (0.35 + off), y + r * (0.55 + off), r / 78);
  }
}
function guide($this, scene, shot) {
  $this.lr_1 = false;
  if (!$this.yq_1 && shot.wf() && $this.dq_1.kl_1 > 0)
    return Unit_instance;
  if ($this.dq_1.kl_1 === 0 || $this.dq_1.nl_1) {
    finger_0($this);
  } else {
    if (get_giant($this.dq_1.ro()) && scene.mj(0) === 0.0 && scene.vh_1 > 44) {
      var _destruct__k2r9zo = spot_0($this.dq_1.ro(), $this.vq_1.k(0), $this.xq_1.k(0));
      var x = _destruct__k2r9zo.b9();
      var y = _destruct__k2r9zo.c9();
      var r = _destruct__k2r9zo.yb();
      // Inline function 'kotlin.math.sin' call
      var x_0 = $this.rq_1 * 13;
      // Inline function 'kotlin.math.abs' call
      var x_1 = Math.sin(x_0);
      var down = Math.abs(x_1);
      finger($this.hq_1, x + r * (0.35 + 0.16 * down), y + r * (0.55 + 0.16 * down), r / 78);
    } else {
      var tmp;
      if ($this.dq_1.ro().xi().equals(Call_JUMP_getInstance()) && $this.dq_1.hl_1.equals(Phase_POSE_getInstance()) && scene.vh_1 > 39 && $this.ar_1.j()) {
        var tmp0 = scene.bi_1;
        var tmp$ret$2;
        $l$block: {
          // Inline function 'kotlin.collections.all' call
          var inductionVariable = 0;
          var last_0 = tmp0.length;
          while (inductionVariable < last_0) {
            var element = tmp0[inductionVariable];
            inductionVariable = inductionVariable + 1 | 0;
            if (!((scene.vh_1 - element | 0) > 40)) {
              tmp$ret$2 = false;
              break $l$block;
            }
          }
          tmp$ret$2 = true;
        }
        tmp = tmp$ret$2;
      } else {
        tmp = false;
      }
      if (tmp) {
        // Inline function 'kotlin.collections.sortedBy' call
        var this_0 = $this.vq_1;
        // Inline function 'kotlin.comparisons.compareBy' call
        var tmp_0 = Screen$guide$lambda;
        var tmp$ret$5 = new sam$kotlin_Comparator$0_6(tmp_0);
        var row = sortedWith(this_0, tmp$ret$5);
        // Inline function 'kotlin.mod' call
        var r_0 = $this.rq_1 * 0.8 % 1.0;
        var tmp_1;
        var tmp_2;
        if (!(r_0 === 0.0)) {
          // Inline function 'kotlin.math.sign' call
          var tmp_3 = sign(r_0);
          // Inline function 'kotlin.math.sign' call
          tmp_2 = !(tmp_3 === sign(1.0));
        } else {
          tmp_2 = false;
        }
        if (tmp_2) {
          tmp_1 = r_0 + 1.0;
        } else {
          tmp_1 = r_0;
        }
        var tmp$ret$6 = tmp_1;
        var k = ease(tmp$ret$6, 0.05, 0.75);
        var _destruct__k2r9zo_0 = spot_0($this.dq_1.ro(), row.k(0), $this.xq_1.k(row.k(0).fo_1));
        var y_0 = _destruct__k2r9zo_0.c9();
        var r_1 = _destruct__k2r9zo_0.yb();
        finger($this.hq_1, first(row).go_1 - r_1 + (last(row).go_1 - first(row).go_1 + 2 * r_1) * k, y_0 + r_1 * 0.8, r_1 / 78);
      } else {
        var tmp_4;
        if ($this.dq_1.hl_1.equals(Phase_POSE_getInstance()) && scene.vh_1 > 39 && $this.dr_1.j()) {
          var tmp0_0 = $this.lq_1;
          var tmp$ret$9;
          $l$block_1: {
            // Inline function 'kotlin.collections.any' call
            var tmp_5;
            if (isInterface(tmp0_0, Collection)) {
              tmp_5 = tmp0_0.j();
            } else {
              tmp_5 = false;
            }
            if (tmp_5) {
              tmp$ret$9 = false;
              break $l$block_1;
            }
            var _iterator__ex2g4s = tmp0_0.g();
            while (_iterator__ex2g4s.h()) {
              var element_0 = _iterator__ex2g4s.i();
              if (missing($this.dq_1.ro(), element_0.fo_1, shot)) {
                tmp$ret$9 = true;
                break $l$block_1;
              }
            }
            tmp$ret$9 = false;
          }
          tmp_4 = tmp$ret$9;
        } else {
          tmp_4 = false;
        }
        if (tmp_4) {
          // Inline function 'kotlin.collections.filter' call
          var tmp0_1 = $this.lq_1;
          // Inline function 'kotlin.collections.filterTo' call
          var destination = ArrayList_init_$Create$();
          var _iterator__ex2g4s_0 = tmp0_1.g();
          while (_iterator__ex2g4s_0.h()) {
            var element_1 = _iterator__ex2g4s_0.i();
            if (missing($this.dq_1.ro(), element_1.fo_1, shot)) {
              destination.f(element_1);
            }
          }
          var away = destination;
          var _iterator__ex2g4s_1 = away.g();
          while (_iterator__ex2g4s_1.h()) {
            var home = _iterator__ex2g4s_1.i();
            var tmp0_2 = $this.vq_1;
            var tmp$ret$14;
            $l$block_2: {
              // Inline function 'kotlin.collections.first' call
              var _iterator__ex2g4s_2 = tmp0_2.g();
              while (_iterator__ex2g4s_2.h()) {
                var element_2 = _iterator__ex2g4s_2.i();
                if (element_2.fo_1 === home.fo_1) {
                  tmp$ret$14 = element_2;
                  break $l$block_2;
                }
              }
              throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
            }
            way_0($this.hq_1, tmp$ret$14, home);
          }
          var home_0 = first(away);
          var tmp0_3 = $this.vq_1;
          var tmp$ret$16;
          $l$block_3: {
            // Inline function 'kotlin.collections.first' call
            var _iterator__ex2g4s_3 = tmp0_3.g();
            while (_iterator__ex2g4s_3.h()) {
              var element_3 = _iterator__ex2g4s_3.i();
              if (element_3.fo_1 === home_0.fo_1) {
                tmp$ret$16 = element_3;
                break $l$block_3;
              }
            }
            throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
          }
          var p = tmp$ret$16;
          var _destruct__k2r9zo_1 = spot_0($this.dq_1.ro(), p, $this.xq_1.k(p.fo_1));
          var y_1 = _destruct__k2r9zo_1.c9();
          var r_2 = _destruct__k2r9zo_1.yb();
          // Inline function 'kotlin.mod' call
          var r_3 = $this.rq_1 * 0.9 % 1.0;
          var tmp_6;
          var tmp_7;
          if (!(r_3 === 0.0)) {
            // Inline function 'kotlin.math.sign' call
            var tmp_8 = sign(r_3);
            // Inline function 'kotlin.math.sign' call
            tmp_7 = !(tmp_8 === sign(1.0));
          } else {
            tmp_7 = false;
          }
          if (tmp_7) {
            tmp_6 = r_3 + 1.0;
          } else {
            tmp_6 = r_3;
          }
          var tmp$ret$18 = tmp_6;
          var k_0 = ease(tmp$ret$18, 0.1, 0.75);
          $this.lr_1 = !$this.dq_1.nm_1;
          if ($this.lr_1) {
            finger($this.hq_1, p.go_1 + (home_0.go_1 - p.go_1) * k_0, y_1 + r_2 * 0.4, r_2 / 78);
          }
        } else {
          var tmp_9;
          if (get_messy($this.dq_1.ro()) && $this.dq_1.hl_1.equals(Phase_POSE_getInstance()) && scene.vh_1 > 39) {
            var tmp0_4 = $this.lq_1;
            var tmp$ret$21;
            $l$block_5: {
              // Inline function 'kotlin.collections.all' call
              var tmp_10;
              if (isInterface(tmp0_4, Collection)) {
                tmp_10 = tmp0_4.j();
              } else {
                tmp_10 = false;
              }
              if (tmp_10) {
                tmp$ret$21 = true;
                break $l$block_5;
              }
              var _iterator__ex2g4s_4 = tmp0_4.g();
              while (_iterator__ex2g4s_4.h()) {
                var element_4 = _iterator__ex2g4s_4.i();
                if (!(scene.ij(element_4.fo_1) > 0.8)) {
                  tmp$ret$21 = false;
                  break $l$block_5;
                }
              }
              tmp$ret$21 = true;
            }
            tmp_9 = tmp$ret$21;
          } else {
            tmp_9 = false;
          }
          if (tmp_9) {
            var _destruct__k2r9zo_2 = spot_0($this.dq_1.ro(), $this.vq_1.k(0), $this.xq_1.k($this.vq_1.k(0).fo_1));
            var x_2 = _destruct__k2r9zo_2.b9();
            var y_2 = _destruct__k2r9zo_2.c9();
            var r_4 = _destruct__k2r9zo_2.yb();
            var tmp_11 = r_4 * 0.6;
            // Inline function 'kotlin.math.sin' call
            var x_3 = $this.rq_1 * 9;
            var tmp$ret$23 = Math.sin(x_3);
            finger($this.hq_1, x_2 + tmp_11 * tmp$ret$23, y_2 + r_4 * 0.2, r_4 / 78);
          }
        }
      }
    }
  }
}
function remarks($this, scene, shot) {
  var _iterator__ex2g4s = $this.vq_1.g();
  while (_iterator__ex2g4s.h()) {
    var p = _iterator__ex2g4s.i();
    // Inline function 'kotlin.let' call
    var who = $this.dq_1.ro().lc_1.k(p.fo_1).ad_1;
    var t = shot.rf_1.k(p.fo_1) / 60;
    if (who.sc_1 > 0.3 && t < who.sc_1 && !shot.sf_1.r(p.fo_1)) {
      // Inline function 'kotlin.let' call
      var destruct = spot_0($this.dq_1.ro(), p, $this.xq_1.k(p.fo_1));
      var x = destruct.b9();
      var y = destruct.c9();
      var r = destruct.yb();
      label($this, 'hmm' + repeat('.', 1 + (numberToInt(t * 6) % 3 | 0) | 0), x, y - r * 1.25, r * 0.5, '#211a38', -0.04);
    }
  }
  if (scene.vh_1 > 24) {
    var _iterator__ex2g4s_0 = $this.vq_1.g();
    while (_iterator__ex2g4s_0.h()) {
      var p_0 = _iterator__ex2g4s_0.i();
      if (equals(flaw($this.dq_1.ro(), p_0.fo_1, shot), Flaw_HIDDEN_getInstance())) {
        // Inline function 'kotlin.let' call
        var destruct_0 = spot_0($this.dq_1.ro(), p_0, $this.xq_1.k(p_0.fo_1));
        var x_0 = destruct_0.b9();
        var y_0 = destruct_0.c9();
        var r_0 = destruct_0.yb();
        label($this, "can't see!", x_0, y_0 - r_0 * 1.35, r_0 * 0.42, '#211a38', 0.05);
      }
    }
  }
}
function roof($this, x, half) {
  var upright = $this.jq_1 > $this.iq_1;
  var tmp;
  if (upright) {
    var tmp0 = $this.iq_1 * 0.02;
    // Inline function 'kotlin.math.min' call
    var b = $this.jq_1 * 0.0115;
    tmp = Math.min(tmp0, b);
  } else {
    var tmp0_0 = $this.iq_1 * 0.01;
    // Inline function 'kotlin.math.min' call
    var b_0 = $this.jq_1 * 0.0178;
    tmp = Math.min(tmp0_0, b_0);
  }
  var u = tmp;
  var tmp0_1 = $this.iq_1;
  // Inline function 'kotlin.math.min' call
  var b_1 = $this.jq_1;
  var rim = Math.min(tmp0_1, b_1) * 0.03;
  if ($this.dq_1.hl_1.equals(Phase_TITLE_getInstance()))
    return $this.jq_1 * (upright ? 0.36 : 0.235);
  return upright ? rim + 16 * u : x - half < rim + 15 * u || x + half > $this.iq_1 - rim - 17 * u ? rim + 9.5 * u : 7.5 * u;
}
function floor($this, size) {
  var tmp = $this.jq_1;
  var tmp_0;
  if ($this.jq_1 > $this.iq_1) {
    var tmp_1 = $this.jq_1 * 0.034;
    var tmp0 = $this.iq_1 * 0.02;
    // Inline function 'kotlin.math.min' call
    var b = $this.jq_1 * 0.0115;
    tmp_0 = tmp_1 + 4.9 * Math.min(tmp0, b) + size * 0.7;
  } else {
    tmp_0 = size * 0.6;
  }
  return tmp - tmp_0;
}
function Label(x, y, half, size) {
  this.xt_1 = x;
  this.yt_1 = y;
  this.zt_1 = half;
  this.au_1 = size;
}
protoOf(Label).bu = function (o) {
  var tmp;
  // Inline function 'kotlin.math.abs' call
  var x = this.xt_1 - o.xt_1;
  if (Math.abs(x) < this.zt_1 + o.zt_1) {
    // Inline function 'kotlin.math.abs' call
    var x_0 = this.yt_1 - o.yt_1;
    tmp = Math.abs(x_0) < (this.au_1 + o.au_1) * 0.5;
  } else {
    tmp = false;
  }
  return tmp;
};
function label($this, text, x, y, size, color, turn) {
  var half = text.length * size * 0.27;
  // Inline function 'kotlin.math.min' call
  var b = $this.iq_1 / 2;
  var tmp = Math.min(half, b);
  var tmp0 = $this.iq_1 - half;
  // Inline function 'kotlin.math.max' call
  var b_0 = $this.iq_1 / 2;
  var tmp$ret$1 = Math.max(tmp0, b_0);
  var at = coerceIn(x, tmp, tmp$ret$1);
  // Inline function 'kotlin.math.max' call
  var b_1 = roof($this, at, half) + size * 0.9;
  var top = Math.max(y, b_1);
  // Inline function 'kotlin.collections.map' call
  var this_0 = listOf_0([0.0, -1.1, 1.1]);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$5 = new Label(at, top + item * size, half, size);
    destination.f(tmp$ret$5);
  }
  var tmp$ret$6;
  $l$block_1: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s_0 = destination.g();
    while (_iterator__ex2g4s_0.h()) {
      var element = _iterator__ex2g4s_0.i();
      var tmp_0;
      if (element.yt_1 >= roof($this, at, half) + size * 0.8) {
        var tmp0_0 = $this.zq_1;
        var tmp$ret$8;
        $l$block_0: {
          // Inline function 'kotlin.collections.none' call
          var tmp_1;
          if (isInterface(tmp0_0, Collection)) {
            tmp_1 = tmp0_0.j();
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$8 = true;
            break $l$block_0;
          }
          var _iterator__ex2g4s_1 = tmp0_0.g();
          while (_iterator__ex2g4s_1.h()) {
            var element_0 = _iterator__ex2g4s_1.i();
            if (element.bu(element_0)) {
              tmp$ret$8 = false;
              break $l$block_0;
            }
          }
          tmp$ret$8 = true;
        }
        tmp_0 = tmp$ret$8;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$6 = element;
        break $l$block_1;
      }
    }
    tmp$ret$6 = null;
  }
  var tmp0_elvis_lhs = tmp$ret$6;
  var tmp_2;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp_2 = tmp0_elvis_lhs;
  }
  var free = tmp_2;
  // Inline function 'kotlin.collections.plusAssign' call
  $this.zq_1.f(free);
  words_0($this.hq_1, text, free.xt_1, free.yt_1, size, color, '#ffffff', turn);
}
function focus_0($this, scene, shot) {
  if (!($this.br_1 === scene)) {
    $this.br_1 = scene;
    $this.ar_1.v2();
    $this.dr_1.v2();
    $this.fr_1.v2();
  }
  if (scene.vh_1 < 24 || $this.dq_1.hl_1.equals(Phase_TITLE_getInstance()))
    return Unit_instance;
  var all = fine($this.dq_1.ro(), shot);
  if (equals($this.dq_1.ro().qc_1, Special_SPY_getInstance()) && !all)
    return Unit_instance;
  var _iterator__ex2g4s = $this.vq_1.g();
  $l$loop_0: while (_iterator__ex2g4s.h()) {
    var p = _iterator__ex2g4s.i();
    var g = p.fo_1;
    var _destruct__k2r9zo = spot_0($this.dq_1.ro(), p, $this.xq_1.k(g));
    var x = _destruct__k2r9zo.b9();
    var y = _destruct__k2r9zo.c9();
    var r = _destruct__k2r9zo.yb();
    if (!(scene.wi(g) == null)) {
      // Inline function 'kotlin.collections.minusAssign' call
      $this.ar_1.c4(g);
      continue $l$loop_0;
    }
    if (flaw($this.dq_1.ro(), g, shot) == null) {
      var tired = !scene.ej() && !content($this.dq_1.ro(), g, shot);
      var tmp;
      if (!all && !tired && scene.bi_1[g] < 0 && !get_flock($this.dq_1.ro()) && !get_messy($this.dq_1.ro())) {
        var tmp_0;
        if ($this.dq_1.kl_1 > 2) {
          tmp_0 = true;
        } else {
          var tmp0 = scene.bi_1;
          var tmp$ret$1;
          $l$block: {
            // Inline function 'kotlin.collections.all' call
            var inductionVariable = 0;
            var last = tmp0.length;
            while (inductionVariable < last) {
              var element = tmp0[inductionVariable];
              inductionVariable = inductionVariable + 1 | 0;
              if (!(element < 0)) {
                tmp$ret$1 = false;
                break $l$block;
              }
            }
            tmp$ret$1 = true;
          }
          tmp_0 = tmp$ret$1;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      if (tmp) {
        // Inline function 'kotlin.collections.minusAssign' call
        $this.ar_1.c4(g);
        continue $l$loop_0;
      }
      // Inline function 'kotlin.collections.getOrPut' call
      var this_0 = $this.ar_1;
      var value = this_0.s1(g);
      var tmp_1;
      if (value == null) {
        // Inline function 'kotlin.also' call
        var this_1 = $this.rq_1;
        if ($this.dq_1.hl_1.equals(Phase_POSE_getInstance()) && !$this.dq_1.nl_1) {
          $this.fq_1.it($this.ar_1.l());
        }
        var answer = this_1;
        this_0.b4(g, answer);
        tmp_1 = answer;
      } else {
        tmp_1 = value;
      }
      var since = tmp_1;
      if (tired && !all) {
        sweat($this.hq_1, x, y, r, $this.rq_1);
        var tmp_2;
        if ($this.dq_1.hl_1.equals(Phase_POSE_getInstance()) && scene.bi_1[g] >= 0) {
          var tmp0_0 = $this.nr_1;
          var tmp$ret$8;
          $l$block_1: {
            // Inline function 'kotlin.collections.none' call
            var tmp_3;
            if (isInterface(tmp0_0, Collection)) {
              tmp_3 = tmp0_0.j();
            } else {
              tmp_3 = false;
            }
            if (tmp_3) {
              tmp$ret$8 = true;
              break $l$block_1;
            }
            var _iterator__ex2g4s_0 = tmp0_0.g();
            while (_iterator__ex2g4s_0.h()) {
              var element_0 = _iterator__ex2g4s_0.i();
              // Inline function 'kotlin.math.abs' call
              var x_0 = element_0.tt_1 - x;
              if (Math.abs(x_0) < r * 1.6) {
                tmp$ret$8 = false;
                break $l$block_1;
              }
            }
            tmp$ret$8 = true;
          }
          tmp_2 = tmp$ret$8;
        } else {
          tmp_2 = false;
        }
        var asked = tmp_2;
        if (asked && ($this.cr_1.l() < 8 || $this.cr_1.r(imul_0($this.dq_1.kl_1, 10) + g | 0))) {
          var tmp0_1 = $this.cr_1;
          // Inline function 'kotlin.collections.plusAssign' call
          var element_1 = imul_0($this.dq_1.kl_1, 10) + g | 0;
          tmp0_1.f(element_1);
        }
        if (asked && $this.cr_1.r(imul_0($this.dq_1.kl_1, 10) + g | 0)) {
          label($this, 'again!', x, y - r * 1.2, r * 0.5, '#ff8a1f', -0.06);
        }
      }
      focus($this.hq_1, x, y, r, 1 - ease($this.rq_1 - since, 0.0, 0.14), get_flock($this.dq_1.ro()) ? 0.2 : rest($this.dq_1.ro(), g, shot), tired, all, $this.rq_1);
    } else {
      // Inline function 'kotlin.collections.minusAssign' call
      $this.ar_1.c4(g);
      var part = scene.mj(g);
      var lacks = scene.nj(g);
      if (get_giant($this.dq_1.ro()) && part < 1) {
        var tmp0_2 = r * 1.25;
        // Inline function 'kotlin.math.min' call
        var b = $this.iq_1 * 0.45;
        var tmp$ret$13 = Math.min(tmp0_2, b);
        meter($this.hq_1, x, y, tmp$ret$13, part, $this.dq_1.ro().lc_1.k(g).cd_1);
      }
      var _destruct__k2r9zo_0 = !get_giant($this.dq_1.ro()) ? to(x, y - r * 1.2) : $this.iq_1 > $this.jq_1 ? to(x - r * 2.2, y) : to(x, y + r * 1.4);
      var wx = _destruct__k2r9zo_0.b9();
      var wy = _destruct__k2r9zo_0.c9();
      if (part > 0 && lacks > 0 && $this.dq_1.hl_1.equals(Phase_POSE_getInstance())) {
        label($this, '' + lacks + ' more!', wx, wy, r * (get_giant($this.dq_1.ro()) ? 0.46 : 0.5), '#ff8a1f', -0.06);
      }
    }
  }
}
function Held(dx, dy, from, x, y) {
  this.cu_1 = dx;
  this.du_1 = dy;
  this.eu_1 = from;
  this.fu_1 = x;
  this.gu_1 = y;
}
function Move(x, y, at) {
  this.hu_1 = x;
  this.iu_1 = y;
  this.ju_1 = at;
}
function moved($this, p) {
  var tmp0_safe_receiver = $this.dr_1.s1(p.fo_1);
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    var tmp = tmp0_safe_receiver.fu_1 + tmp0_safe_receiver.cu_1;
    var tmp0 = tmp0_safe_receiver.gu_1 + tmp0_safe_receiver.du_1;
    // Inline function 'kotlin.math.min' call
    var b = p.ho_1;
    var tmp$ret$2 = Math.min(tmp0, b);
    return new Place(p.fo_1, tmp, tmp$ret$2, p.io_1, p.jo_1, p.ko_1);
  }
  var tmp1_elvis_lhs = $this.fr_1.s1(p.fo_1);
  var tmp_0;
  if (tmp1_elvis_lhs == null) {
    return p;
  } else {
    tmp_0 = tmp1_elvis_lhs;
  }
  var from = tmp_0;
  var k = ease($this.rq_1 - from.ju_1, 0.0, 0.25);
  return new Place(p.fo_1, from.hu_1 + (p.go_1 - from.hu_1) * k, from.iu_1 + (p.ho_1 - from.iu_1) * k, p.io_1, p.jo_1, p.ko_1);
}
function dangle($this, face) {
  var _iterator__ex2g4s = listOf_0([to(Dial_ARM_L_getInstance(), 1.0), to(Dial_ARM_R_getInstance(), 1.0), to(Dial_POP_getInstance(), 0.8), to(Dial_OPEN_getInstance(), 0.8), to(Dial_WIDTH_getInstance(), 0.6), to(Dial_SMILE_getInstance(), 0.3), to(Dial_BROW_getInstance(), 1.0), to(Dial_WORRY_getInstance(), 0.3)]).g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var dial = _destruct__k2r9zo.b9();
    var to_0 = _destruct__k2r9zo.c9();
    face.ge(dial, to_0);
  }
  var tmp = Dial_STRETCH_getInstance();
  // Inline function 'kotlin.math.sin' call
  var x = $this.rq_1 * 17;
  var tmp$ret$0 = Math.sin(x);
  face.ge(tmp, 0.2 + 0.05 * tmp$ret$0);
  var tmp_0 = Dial_LEAN_getInstance();
  // Inline function 'kotlin.math.sin' call
  var x_0 = $this.rq_1 * 11;
  var tmp$ret$1 = Math.sin(x_0);
  face.ge(tmp_0, 0.09 * tmp$ret$1);
}
function sweep($this, rub, x, y) {
  if (!($this.wq_1 === $this.dq_1.ro()))
    return emptyList();
  var tmp0 = x - rub.ku_1;
  // Inline function 'kotlin.math.hypot' call
  var y_0 = y - rub.lu_1;
  var tmp = hypot(tmp0, y_0);
  var tmp0_0 = $this.iq_1;
  // Inline function 'kotlin.math.min' call
  var b = $this.jq_1;
  var tmp$ret$1 = Math.min(tmp0_0, b);
  var steps = 1 + coerceAtMost(numberToInt(tmp / (tmp$ret$1 * 0.03)), 40) | 0;
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0_1 = numberRangeToNumber(1, steps);
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var inductionVariable = tmp0_1.ra_1;
  var last = tmp0_1.sa_1;
  if (inductionVariable <= last)
    do {
      var element = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var i = element;
      var sx = rub.ku_1 + (x - rub.ku_1) * i / steps;
      var sy = rub.lu_1 + (y - rub.lu_1) * i / steps;
      var tmp_0;
      if (get_flock($this.dq_1.ro())) {
        // Inline function 'kotlin.collections.filter' call
        var tmp0_2 = $this.dq_1.qo().gj();
        // Inline function 'kotlin.collections.filterTo' call
        var destination_0 = ArrayList_init_$Create$();
        var _iterator__ex2g4s = tmp0_2.g();
        while (_iterator__ex2g4s.h()) {
          var element_0 = _iterator__ex2g4s.i();
          var tmp_1;
          if (element_0.ph_1 > 0.4) {
            // Inline function 'kotlin.let' call
            var destruct = spot(element_0, $this.dq_1.ro(), $this.vq_1, $this.xq_1);
            var bx = destruct.b9();
            var by = destruct.c9();
            var r = destruct.yb();
            var tmp_2;
            // Inline function 'kotlin.math.abs' call
            var x_0 = sx - bx;
            if (Math.abs(x_0) < r) {
              // Inline function 'kotlin.math.abs' call
              var x_1 = sy - by;
              tmp_2 = Math.abs(x_1) < r * 2.4;
            } else {
              tmp_2 = false;
            }
            tmp_1 = tmp_2;
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            destination_0.f(element_0);
          }
        }
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
        var _iterator__ex2g4s_0 = destination_0.g();
        while (_iterator__ex2g4s_0.h()) {
          var item = _iterator__ex2g4s_0.i();
          var tmp$ret$14 = new Pigeon(item.oh_1);
          destination_1.f(tmp$ret$14);
        }
        tmp_0 = destination_1;
      } else if ($this.dq_1.ro().xi().equals(Call_JUMP_getInstance())) {
        // Inline function 'kotlin.collections.filter' call
        var tmp0_3 = $this.vq_1;
        // Inline function 'kotlin.collections.filterTo' call
        var destination_2 = ArrayList_init_$Create$();
        var _iterator__ex2g4s_1 = tmp0_3.g();
        while (_iterator__ex2g4s_1.h()) {
          var element_1 = _iterator__ex2g4s_1.i();
          var look = $this.dq_1.ro().lc_1.k(element_1.fo_1).zc_1;
          var tmp_3;
          // Inline function 'kotlin.math.abs' call
          var x_2 = sx - element_1.go_1;
          if (Math.abs(x_2) < look.nd_1 * element_1.io_1) {
            var containsLower = element_1.ho_1 - look.ld_1 * 1.3 * element_1.io_1;
            tmp_3 = sy <= element_1.ho_1 + 40 * element_1.io_1 ? containsLower <= sy : false;
          } else {
            tmp_3 = false;
          }
          if (tmp_3) {
            destination_2.f(element_1);
          }
        }
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_2, 10));
        var _iterator__ex2g4s_2 = destination_2.g();
        while (_iterator__ex2g4s_2.h()) {
          var item_0 = _iterator__ex2g4s_2.i();
          var tmp$ret$21 = new Someone(item_0.fo_1);
          destination_3.f(tmp$ret$21);
        }
        tmp_0 = destination_3;
      } else {
        tmp_0 = emptyList();
      }
      var list = tmp_0;
      addAll(destination, list);
    }
     while (!(element === last));
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_4 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_3 = destination.g();
  while (_iterator__ex2g4s_3.h()) {
    var element_2 = _iterator__ex2g4s_3.i();
    if (rub.nu_1.f(element_2)) {
      destination_4.f(element_2);
    }
  }
  return destination_4;
}
function Rub(x, y, way) {
  way = way === VOID ? 0.0 : way;
  this.ku_1 = x;
  this.lu_1 = y;
  this.mu_1 = way;
  var tmp = this;
  // Inline function 'kotlin.collections.mutableSetOf' call
  tmp.nu_1 = LinkedHashSet_init_$Create$();
}
function stir($this, face, habit, part) {
  var tmp;
  switch (habit == null ? -1 : habit.v1_1) {
    case 11:
      var tmp_0;
      if (face.fe(Dial_TEARS_getInstance()) > 0.5) {
        soothe($this, face, part);
        tmp_0 = Unit_instance;
      } else {
        tmp_0 = Unit_instance;
      }

      tmp = tmp_0;
      break;
    case 0:
      var tmp_1;
      if (face.fe(Dial_LID_L_getInstance()) > 0.8) {
        face.ge(Dial_LID_R_getInstance(), 1 - 0.85 * part);
        tmp_1 = Unit_instance;
      } else {
        tmp_1 = Unit_instance;
      }

      tmp = tmp_1;
      break;
    case 4:
      var tmp_2;
      if (face.fe(Dial_BUBBLE_getInstance()) > 0.2 && get_giant($this.dq_1.ro())) {
        face.ge(Dial_BUBBLE_getInstance(), 0.4 + 1.1 * part);
        face.ge(Dial_CROSS_getInstance(), part);
        face.ge(Dial_POP_getInstance(), part);
        tmp_2 = Unit_instance;
      } else {
        tmp_2 = Unit_instance;
      }

      tmp = tmp_2;
      break;
    default:
      tmp = Unit_instance;
      break;
  }
  return tmp;
}
function soothe($this, face, part) {
  face.he(Dial_TEARS_getInstance(), 0.0, part);
  face.he(Dial_SMILE_getInstance(), 0.9, part);
  face.he(Dial_WORRY_getInstance(), 0.0, part);
  var _iterator__ex2g4s = listOf_0([Dial_LID_L_getInstance(), Dial_LID_R_getInstance()]).g();
  while (_iterator__ex2g4s.h()) {
    var lid = _iterator__ex2g4s.i();
    face.he(lid, 0.2, ease(part, 0.4, 0.9));
  }
  face.he(Dial_SQUINT_getInstance(), 0.3, part);
}
function hidden($this, p) {
  return !($this.dq_1.ro().lc_1.k(p.fo_1).bd_1 == null);
}
function finger_0($this) {
  var ahead = $this.dq_1.dm_1 >= 0;
  var tmp0 = $this.vq_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element.fo_1 === (ahead ? $this.dq_1.dm_1 : $this.dq_1.bm_1)) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  var tmp0_elvis_lhs = tmp$ret$0;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var p = tmp;
  var t = ($this.dq_1.qo().vh_1 - (ahead ? $this.dq_1.em_1 : $this.dq_1.cm_1) | 0) / 60;
  if (t < 0)
    return Unit_instance;
  var _destruct__k2r9zo = spot_0($this.dq_1.ro(), p, $this.xq_1.k(p.fo_1));
  var x = _destruct__k2r9zo.b9();
  var y = _destruct__k2r9zo.c9();
  var r = _destruct__k2r9zo.yb();
  var tmp_0;
  if (ahead) {
    var tmp_1 = 2.2 * (1 - ease(t, 0.0, 0.5)) + 0.1;
    // Inline function 'kotlin.math.sin' call
    var x_0 = t * 7;
    tmp_0 = tmp_1 + 0.1 * Math.sin(x_0);
  } else {
    tmp_0 = 2.6 * ease(t, 0.08, 0.4);
  }
  var off = tmp_0;
  var title = $this.dq_1.hl_1.equals(Phase_TITLE_getInstance());
  var tmp0_0 = y + r * (title ? 0.5 : 0.75);
  // Inline function 'kotlin.math.min' call
  var b = p.ho_1 - 20 * p.io_1;
  var low = Math.min(tmp0_0, b);
  if (!ahead && t < 0.3) {
    var tmp0_1 = $this.iq_1;
    // Inline function 'kotlin.math.min' call
    var b_0 = $this.jq_1;
    var tmp$ret$4 = Math.min(tmp0_1, b_0);
    pow($this.hq_1, x, low, tmp$ret$4 / 720, t);
  }
  if (ahead || t < 0.4) {
    finger($this.hq_1, x + r * (0.05 + off * 0.6), low + r * off * 0.6, r / (title ? 88 : 62));
  }
}
function Lurk(x, y, r, at) {
  this.lt_1 = x;
  this.mt_1 = y;
  this.nt_1 = r;
  this.ot_1 = at;
}
function Pow(x, y, at) {
  this.pt_1 = x;
  this.qt_1 = y;
  this.rt_1 = at;
}
function Word_0(text, x, y, at) {
  this.st_1 = text;
  this.tt_1 = x;
  this.ut_1 = y;
  this.vt_1 = at;
  this.wt_1 = 0.4 + 0.1 * this.st_1.length;
}
function meant($this, x, y) {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = $this.vq_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    // Inline function 'kotlin.let' call
    var it = flaw($this.dq_1.ro(), element.fo_1, $this.dq_1.qo().vi());
    if (!(it == null) && !equals(it, Flaw_HIDDEN_getInstance())) {
      destination.f(element);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var _iterator__ex2g4s_0 = destination.g();
  while (_iterator__ex2g4s_0.h()) {
    var item = _iterator__ex2g4s_0.i();
    // Inline function 'kotlin.let' call
    var destruct = spot_0($this.dq_1.ro(), item, $this.xq_1.k(item.fo_1));
    var gx = destruct.b9();
    var gy = destruct.c9();
    var r = destruct.yb();
    var tmp0_0 = x - gx;
    // Inline function 'kotlin.math.hypot' call
    var y_0 = y - gy;
    var tmp$ret$8 = hypot(tmp0_0, y_0) / r;
    var tmp$ret$7 = to(item.fo_1, tmp$ret$8);
    destination_0.f(tmp$ret$7);
  }
  var tmp$ret$11;
  $l$block_0: {
    // Inline function 'kotlin.collections.minByOrNull' call
    var iterator = destination_0.g();
    if (!iterator.h()) {
      tmp$ret$11 = null;
      break $l$block_0;
    }
    var minElem = iterator.i();
    if (!iterator.h()) {
      tmp$ret$11 = minElem;
      break $l$block_0;
    }
    var minValue = minElem.i9_1;
    do {
      var e = iterator.i();
      var v = e.i9_1;
      if (compareTo(minValue, v) > 0) {
        minElem = e;
        minValue = v;
      }
    }
     while (iterator.h());
    tmp$ret$11 = minElem;
  }
  var tmp0_safe_receiver = tmp$ret$11;
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_0;
    if (tmp0_safe_receiver.i9_1 < 0.9) {
      tmp_0 = tmp0_safe_receiver;
    } else {
      tmp_0 = null;
    }
    tmp = tmp_0;
  }
  var tmp1_safe_receiver = tmp;
  var tmp_1;
  if (tmp1_safe_receiver == null) {
    tmp_1 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_1 = new Someone(tmp1_safe_receiver.h9_1);
  }
  return tmp_1;
}
function someone($this, x, y) {
  var shot = $this.dq_1.qo().vi();
  if (!get_shy($this.dq_1.ro())) {
    var tmp0_safe_receiver = meant($this, x, y);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
  }
  var _iterator__ex2g4s = reversed($this.vq_1).g();
  while (_iterator__ex2g4s.h()) {
    var p = _iterator__ex2g4s.i();
    var look = $this.dq_1.ro().lc_1.k(p.fo_1).zc_1;
    var top = p.ho_1 - (look.ld_1 * 1.06 + $this.xq_1.k(p.fo_1).fe(Dial_HOP_getInstance()) * p.jo_1) * p.io_1;
    var high = hidden($this, p) ? 30 : 6;
    var tmp;
    // Inline function 'kotlin.math.abs' call
    var x_0 = x - p.go_1;
    if (Math.abs(x_0) < look.nd_1 * 1.12 * p.io_1) {
      var containsLower = top - high * p.io_1;
      tmp = y <= p.ho_1 + 14 * p.io_1 ? containsLower <= y : false;
    } else {
      tmp = false;
    }
    if (tmp)
      return new Someone(p.fo_1);
  }
  var tmp0 = $this.lq_1;
  var tmp$ret$3;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s_0 = tmp0.g();
    while (_iterator__ex2g4s_0.h()) {
      var element = _iterator__ex2g4s_0.i();
      var tmp_0;
      var tmp_1;
      if (!get_shy($this.dq_1.ro()) && missing($this.dq_1.ro(), element.fo_1, shot)) {
        // Inline function 'kotlin.math.abs' call
        var x_1 = x - element.go_1;
        tmp_1 = Math.abs(x_1) < 70 * element.io_1;
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        var containsLower_0 = element.ho_1 - 200 * element.io_1;
        tmp_0 = y <= element.ho_1 + 30 * element.io_1 ? containsLower_0 <= y : false;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$3 = element;
        break $l$block;
      }
    }
    tmp$ret$3 = null;
  }
  var tmp1_safe_receiver = tmp$ret$3;
  if (tmp1_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return new Someone(tmp1_safe_receiver.fo_1);
  }
  var tmp0_0 = $this.vq_1;
  var tmp$ret$8;
  $l$block_1: {
    // Inline function 'kotlin.collections.minByOrNull' call
    var iterator = tmp0_0.g();
    if (!iterator.h()) {
      tmp$ret$8 = null;
      break $l$block_1;
    }
    var minElem = iterator.i();
    if (!iterator.h()) {
      tmp$ret$8 = minElem;
      break $l$block_1;
    }
    var it = minElem;
    var _destruct__k2r9zo = spot_0($this.dq_1.ro(), it, $this.xq_1.k(it.fo_1));
    var gx = _destruct__k2r9zo.b9();
    var gy = _destruct__k2r9zo.c9();
    var minValue = (gx - x) * (gx - x) + (gy - y) * (gy - y);
    do {
      var e = iterator.i();
      var _destruct__k2r9zo_0 = spot_0($this.dq_1.ro(), e, $this.xq_1.k(e.fo_1));
      var gx_0 = _destruct__k2r9zo_0.b9();
      var gy_0 = _destruct__k2r9zo_0.c9();
      var v = (gx_0 - x) * (gx_0 - x) + (gy_0 - y) * (gy_0 - y);
      if (compareTo(minValue, v) > 0) {
        minElem = e;
        minValue = v;
      }
    }
     while (iterator.h());
    tmp$ret$8 = minElem;
  }
  var tmp2_safe_receiver = tmp$ret$8;
  var tmp_2;
  if (tmp2_safe_receiver == null) {
    tmp_2 = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_3;
    var _destruct__k2r9zo_1 = spot_0($this.dq_1.ro(), tmp2_safe_receiver, $this.xq_1.k(tmp2_safe_receiver.fo_1));
    var gx_1 = _destruct__k2r9zo_1.b9();
    var gy_1 = _destruct__k2r9zo_1.c9();
    var r = _destruct__k2r9zo_1.yb();
    if (near($this, x - gx_1, y - gy_1, r * 1.9)) {
      tmp_3 = tmp2_safe_receiver;
    } else {
      tmp_3 = null;
    }
    tmp_2 = tmp_3;
  }
  var tmp3_safe_receiver = tmp_2;
  var tmp_4;
  if (tmp3_safe_receiver == null) {
    tmp_4 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_4 = new Someone(tmp3_safe_receiver.fo_1);
  }
  return tmp_4;
}
function near($this, x, y, r) {
  return x * x + y * y < r * r;
}
function tag($this) {
  var tmp0 = $this.dq_1.jl_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if ($this.eq_1.ao(element)) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  var tmp0_elvis_lhs = tmp$ret$0;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var who = tmp;
  var tmp0_0 = $this.vq_1;
  var tmp$ret$2;
  $l$block_0: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s_0 = tmp0_0.g();
    while (_iterator__ex2g4s_0.h()) {
      var element_0 = _iterator__ex2g4s_0.i();
      if ($this.dq_1.ro().lc_1.k(element_0.fo_1).yc_1 === who && !hidden($this, element_0)) {
        tmp$ret$2 = element_0;
        break $l$block_0;
      }
    }
    tmp$ret$2 = null;
  }
  var tmp1_elvis_lhs = tmp$ret$2;
  var tmp_0;
  if (tmp1_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp_0 = tmp1_elvis_lhs;
  }
  var place = tmp_0;
  var late = 1 - ease($this.rq_1 - $this.pq_1, 0.0, 0.45);
  var _destruct__k2r9zo = spot_0($this.dq_1.ro(), place, $this.xq_1.k(place.fo_1));
  var y = _destruct__k2r9zo.c9();
  var r = _destruct__k2r9zo.yb();
  var tmp0_1 = $this.vq_1;
  var tmp$ret$4;
  $l$block_2: {
    // Inline function 'kotlin.collections.none' call
    var tmp_1;
    if (isInterface(tmp0_1, Collection)) {
      tmp_1 = tmp0_1.j();
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp$ret$4 = true;
      break $l$block_2;
    }
    var _iterator__ex2g4s_1 = tmp0_1.g();
    while (_iterator__ex2g4s_1.h()) {
      var element_1 = _iterator__ex2g4s_1.i();
      if (element_1.ho_1 > place.ho_1 + 1) {
        tmp$ret$4 = false;
        break $l$block_2;
      }
    }
    tmp$ret$4 = true;
  }
  var first = tmp$ret$4;
  var tmp0_2 = 27 * place.io_1;
  // Inline function 'kotlin.math.min' call
  var b = r * (first ? 0.5 : 0.4);
  var size = Math.min(tmp0_2, b);
  var half = name(who).length * size * 0.27;
  var tmp_2;
  if ($this.iq_1 > $this.jq_1 && place.go_1 + half > $this.iq_1 * 0.7) {
    var tmp_3 = $this.jq_1;
    var tmp0_3 = $this.iq_1 * 0.01;
    // Inline function 'kotlin.math.min' call
    var b_0 = $this.jq_1 * 0.0178;
    tmp_2 = tmp_3 - 10.8 * Math.min(tmp0_3, b_0);
  } else {
    tmp_2 = $this.jq_1;
  }
  var floor = tmp_2;
  var tmp_4 = name(who);
  var tmp_5 = coerceIn(place.go_1, half, $this.iq_1 - half) + $this.iq_1 * late * late;
  var tmp_6;
  if (first) {
    // Inline function 'kotlin.math.min' call
    var a = place.ho_1 + 24 * place.io_1;
    tmp_6 = Math.min(a, floor);
  } else {
    tmp_6 = y - r * 1.75;
  }
  words_0($this.hq_1, tmp_4, tmp_5, tmp_6, size, '#ffd23f', '#211a38', -0.02);
}
function reveal($this, t) {
  var print = $this.dq_1.so();
  var tmp0_elvis_lhs = $this.kq_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = new Photo(print, $this.iq_1, $this.jq_1, true);
    $this.kq_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var shot = tmp;
  var tmp0 = $this.iq_1;
  // Inline function 'kotlin.math.min' call
  var b = $this.jq_1;
  var m = Math.min(tmp0, b);
  var worst = print.pf_1;
  var zoom = worst == null || shot.pk_1 ? 0.0 : ease(t, 0.42, 0.6) * (1 - ease(t, 1.5, 1.75));
  var card = worst == null ? ease(t, 0.95, 1.25) : ease(t, 1.65, 1.95);
  var tmp4 = !(worst == null) && t > 0.42;
  $l$block: {
    // Inline function 'blink.web.Screen.once' call
    if (!tmp4 || !(($this.oq_1 & 1 << 0) === 0)) {
      break $l$block;
    }
    $this.oq_1 = $this.oq_1 | 1 << 0;
    if (!$this.dq_1.nl_1) {
      $this.fq_1.ou();
    }
  }
  var tmp4_0 = !(worst == null) && t > 0.66;
  $l$block_0: {
    // Inline function 'blink.web.Screen.once' call
    if (!tmp4_0 || !(($this.oq_1 & 1 << 1) === 0)) {
      break $l$block_0;
    }
    $this.oq_1 = $this.oq_1 | 1 << 1;
    if (!$this.dq_1.nl_1) {
      $this.fq_1.jt();
    }
  }
  var tmp4_1 = worst == null && t > 0.75;
  $l$block_1: {
    // Inline function 'blink.web.Screen.once' call
    if (!tmp4_1 || !(($this.oq_1 & 1 << 2) === 0)) {
      break $l$block_1;
    }
    $this.oq_1 = $this.oq_1 | 1 << 2;
    if (!$this.dq_1.nl_1) {
      $this.fq_1.pu(print.kf_1);
    }
  }
  var tmp4_2 = card > 0.05;
  $l$block_2: {
    // Inline function 'blink.web.Screen.once' call
    if (!tmp4_2 || !(($this.oq_1 & 1 << 3) === 0)) {
      break $l$block_2;
    }
    $this.oq_1 = $this.oq_1 | 1 << 3;
    if (!$this.dq_1.nl_1) {
      $this.fq_1.fl();
    }
  }
  var tmp0_0 = $this.hq_1;
  // Inline function 'blink.web.fill' call
  tmp0_0.fillStyle = get_wall(print);
  tmp0_0.beginPath();
  tmp0_0.rect(0.0, 0.0, $this.iq_1, $this.jq_1);
  tmp0_0.fill();
  if (card > 0) {
    room_0($this.hq_1, print.jf_1, $this.iq_1, $this.jq_1, VOID, get_hall(print.kf_1));
  }
  $this.hq_1.save();
  $this.hq_1.translate($this.iq_1 / 2, $this.jq_1 * (0.5 - 0.03 * card));
  $this.hq_1.rotate(-0.035 * card);
  $this.hq_1.scale(1 - 0.16 * card, 1 - 0.16 * card);
  $this.hq_1.translate(-$this.iq_1 / 2, -$this.jq_1 / 2);
  if (!(worst == null) && zoom > 0) {
    var jolt = (1 - ease(t, 0.58, 0.85)) * ease(t, 0.5, 0.6) * m * ($this.tq_1 ? 0.0 : 0.012);
    // Inline function 'kotlin.math.sin' call
    var x = t * 90;
    var tmp_0 = Math.sin(x) * jolt;
    // Inline function 'kotlin.math.sin' call
    var x_0 = t * 71;
    var tmp$ret$14 = Math.sin(x_0);
    $this.hq_1.translate(tmp_0, tmp$ret$14 * jolt);
    shot.ct($this.hq_1, new Aim(worst, zoom));
  }
  if (card > 0) {
    var rim = m * 0.035 * card;
    var tmp0_1 = $this.hq_1;
    // Inline function 'blink.web.fill' call
    tmp0_1.fillStyle = 'rgba(33,26,56,.25)';
    tmp0_1.beginPath();
    tmp0_1.rect(-rim + 14, -rim + 18, $this.iq_1 + rim * 2, $this.jq_1 + rim * 4);
    tmp0_1.fill();
    // Inline function 'blink.web.fill' call
    var this_1 = $this.hq_1;
    this_1.fillStyle = '#ffffff';
    this_1.beginPath();
    this_1.rect(-rim, -rim, $this.iq_1 + rim * 2, $this.jq_1 + rim * 4);
    this_1.fill();
    $this.hq_1.fillStyle = '#211a38';
    $this.hq_1.font = '800 ' + m * 0.05 * card + 'px Figtree';
    // Inline function 'org.w3c.dom.LEFT' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    $this.hq_1.textAlign = 'left';
    $this.hq_1.fillText($this.eq_1.un(), m * 0.01, $this.jq_1 + rim * 1.95);
    // Inline function 'org.w3c.dom.RIGHT' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    $this.hq_1.textAlign = 'right';
    $this.hq_1.fillText('' + (print.jf_1 + 1 | 0) + '/24', $this.iq_1 - m * 0.01, $this.jq_1 + rim * 1.95);
  }
  if (print.eg()) {
    shot.at($this.hq_1, ease(t, 0.5, 0.9));
    var tmp4_3 = t > 0.5;
    $l$block_3: {
      // Inline function 'blink.web.Screen.once' call
      if (!tmp4_3 || !(($this.oq_1 & 1 << 4) === 0)) {
        break $l$block_3;
      }
      $this.oq_1 = $this.oq_1 | 1 << 4;
      if (!$this.dq_1.nl_1) {
        $this.fq_1.qu();
      }
    }
  } else {
    $this.hq_1.drawImage(shot.jk_1, 0.0, 0.0);
  }
  var stars = 0;
  // Inline function 'kotlin.collections.sortedBy' call
  var this_2 = withIndex(print.mf_1);
  // Inline function 'kotlin.comparisons.compareBy' call
  var tmp_1 = Screen$reveal$lambda;
  var tmp$ret$28 = new sam$kotlin_Comparator$0_7(tmp_1);
  var _iterator__ex2g4s = sortedWith(this_2, tmp$ret$28).g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var n = _destruct__k2r9zo.b9();
    var flaw = _destruct__k2r9zo.c9();
    if (flaw == null) {
      var at = worst == null ? 0.18 + stars * 0.07 : 1.75 + stars * 0.07;
      var k = ease(t, at, at + 0.14);
      var _unary__edvuaz = stars;
      stars = _unary__edvuaz + 1 | 0;
      var star_0 = _unary__edvuaz;
      var tmp2 = 8 + star_0 | 0;
      var tmp4_4 = t > at;
      $l$block_4: {
        // Inline function 'blink.web.Screen.once' call
        if (!tmp4_4 || !(($this.oq_1 & 1 << tmp2) === 0)) {
          break $l$block_4;
        }
        $this.oq_1 = $this.oq_1 | 1 << tmp2;
        if (!$this.dq_1.nl_1) {
          $this.fq_1.ru(star_0);
        }
      }
      var _destruct__k2r9zo_0 = shot.ys(n);
      var x_1 = _destruct__k2r9zo_0.b9();
      var y = _destruct__k2r9zo_0.c9();
      var r = _destruct__k2r9zo_0.yb();
      if (k > 0) {
        var tmp_2 = x_1 + r * 0.75;
        var tmp_3 = y - r * 0.85;
        var tmp_4 = r * 0.42 * k * (1 + 0.4 * (1 - ease(t, at + 0.1, at + 0.25)));
        // Inline function 'kotlin.math.sin' call
        var x_2 = t * 3 + n;
        var tmp$ret$31 = Math.sin(x_2);
        star($this.hq_1, tmp_2, tmp_3, tmp_4, tmp$ret$31 * 0.12);
      }
    } else {
      var at_0 = n === worst || shot.pk_1 ? 0.62 : 1.75 + n * 0.06;
      shot.qk($this.hq_1, n, ease(t, at_0, at_0 + 0.26));
    }
  }
  $this.hq_1.restore();
  if (worst == null && !$this.tq_1) {
    confetti($this, t - 0.75);
  }
  if (print.fg() && !$this.tq_1) {
    confetti($this, t - 1.6);
  }
  var late = $this.dq_1.jm_1 / 60;
  if (late >= 0 && t - late < 0.9) {
    words_0($this.hq_1, 'Too late!', $this.iq_1 * 0.82, $this.jq_1 * 0.88 - 60 * (t - late) * m / 720, m * 0.075 * ease(t - late, 0.0, 0.1), '#8f86f2', '#ffffff', -0.08);
  }
  var flash = (1 - ease(t, 0.03, 0.3)) * ($this.tq_1 ? 0.35 : dark(print.kf_1, print.lf_1.qf_1) ? 0.7 : 0.8);
  if (flash > 0) {
    var tmp0_2 = $this.hq_1;
    // Inline function 'blink.web.fill' call
    tmp0_2.fillStyle = 'rgba(255,255,255,' + flash + ')';
    tmp0_2.beginPath();
    tmp0_2.rect(0.0, 0.0, $this.iq_1, $this.jq_1);
    tmp0_2.fill();
  }
}
function confetti($this, t) {
  if (t < 0)
    return Unit_instance;
  var rng = new Rng($this.dq_1.so().lf_1.qf_1);
  var tmp0 = $this.iq_1;
  // Inline function 'kotlin.math.min' call
  var b = $this.jq_1;
  var m = Math.min(tmp0, b);
  var inductionVariable = 0;
  if (inductionVariable < 60)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var side = (i % 2 | 0) === 0 ? -1 : 1;
      var vx = (-side | 0) * rng.zd(0.15, 1.1) * m;
      var vy = -rng.zd(0.7, 1.7) * m;
      var color = rng.id(listOf_0(['#ff3b4e', '#ffd23f', '#2f6df0', '#17a673', '#ff8fc0']));
      var turn = rng.zd(-9.0, 9.0);
      var x = $this.iq_1 / 2 + side * $this.iq_1 * 0.56 + vx * t * (1.6 - t * 0.35);
      var y = $this.jq_1 * 1.04 + vy * t + m * 1.25 * t * t;
      if (y < $this.jq_1 + 30) {
        // Inline function 'blink.web.at' call
        var this_0 = $this.hq_1;
        this_0.save();
        this_0.translate(x, y);
        if (!(1.0 === 1.0)) {
          this_0.scale(1.0, 1.0);
        }
        this_0.rotate(turn * t);
        // Inline function 'blink.web.fill' call
        this_0.fillStyle = color;
        this_0.beginPath();
        this_0.rect(-m * 0.011, -m * 0.006, m * 0.022, m * 0.012);
        this_0.fill();
        this_0.restore();
      }
    }
     while (inductionVariable < 60);
}
function texts($this) {
  var call = $this.dq_1.ro().xi();
  var tmp0_subject = $this.dq_1.ro().qc_1;
  var tmp;
  switch (tmp0_subject == null ? -1 : tmp0_subject.v1_1) {
    case 1:
      var tmp1_subject = $this.dq_1.ro().lc_1.k(0).ad_1.rc_1;
      switch (tmp1_subject == null ? -1 : tmp1_subject.v1_1) {
        case 0:
          tmp = 'Wake up!';
          break;
        case 4:
          tmp = 'Pop it!';
          break;
        default:
          tmp = 'Cheer up!';
          break;
      }

      break;
    case 2:
      tmp = 'Closer!';
      break;
    case 3:
      tmp = 'Shoo!';
      break;
    case 4:
      tmp = 'Find the spy!';
      break;
    case 5:
      tmp = 'Wipe them clean!';
      break;
    case 7:
      tmp = 'The last picture!';
      break;
    default:
      var tmp_0;
      switch (call.v1_1) {
        case 0:
          tmp_0 = 'Say cheese!';
          break;
        case 1:
          tmp_0 = 'Jump together!';
          break;
        case 2:
          tmp_0 = 'Silly faces!';
          break;
        case 3:
          tmp_0 = 'Everybody blink!';
          break;
        case 4:
          tmp_0 = "Don't laugh!";
          break;
        case 5:
          tmp_0 = 'Freeze!';
          break;
        case 6:
          tmp_0 = 'Lift the trophy!';
          break;
        default:
          noWhenBranchMatchedException();
          break;
      }

      tmp = tmp_0;
      break;
  }
  $this.ls('call', tmp);
  var waits = $this.dq_1.hl_1.equals(Phase_TITLE_getInstance());
  var left = $this.dq_1.hl_1.equals(Phase_POSE_getInstance()) ? $this.dq_1.qo().bj() : 0;
  find('clock').style.setProperty('--left', waits ? '100%' : '' + 100.0 * coerceIn_0(left, 0, $this.dq_1.ro().mc_1) / $this.dq_1.ro().mc_1 + '%');
  find('clock').classList.toggle('soon', $this.dq_1.hl_1.equals(Phase_POSE_getInstance()) && left < $this.dq_1.ro().mc_1 * 0.3);
  find('bomb').classList.toggle('tired', !$this.dq_1.qo().fj());
  find('bomb').classList.toggle('aside', $this.dq_1.qo().cj() > 0 && $this.dq_1.qo().vi().rj() > 0.4);
  find('bomb').classList.toggle('back', $this.lr_1 && $this.dq_1.hl_1.equals(Phase_POSE_getInstance()));
  ensureNotNull(document.body).classList.toggle('eager', $this.dq_1.jp());
  var inductionVariable = 0;
  if (inductionVariable < 3)
    do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      ensureNotNull(document.getElementById('heart' + k)).classList.toggle('lost', k >= $this.dq_1.uo());
    }
     while (inductionVariable < 3);
  $this.ls('roll', '' + ($this.dq_1.kl_1 + 1 | 0) + '/24');
  find('hearts').classList.toggle('ouch', $this.dq_1.hl_1.equals(Phase_REVEAL_getInstance()) && !$this.dq_1.so().of_1 && $this.dq_1.kl_1 > 0);
  var counted = $this.dq_1.um() - ($this.dq_1.hl_1.equals(Phase_REVEAL_getInstance()) && $this.dq_1.ml_1 < 45 ? $this.dq_1.so().cg() + gift($this.dq_1.ip()) | 0 : 0) | 0;
  $this.ls('count', '\u2605 ' + counted);
  var goal = !($this.dq_1.tl_1 == null) ? $this.dq_1.vm() : $this.rr_1;
  var beaten = counted > goal;
  if (beaten && !$this.sr_1 && goal > 0 && !$this.dq_1.nl_1) {
    $this.sr_1 = true;
    $this.fq_1.ru(7);
  }
  $this.ls('goal', goal === 0 ? '' : beaten ? !($this.dq_1.tl_1 == null) ? '' + (counted - goal | 0) + ' ahead!' : 'New best!' : !($this.dq_1.tl_1 == null) ? 'Beat ' + goal : 'Best ' + goal);
  find('goal').classList.toggle('won', beaten);
  $this.ls('friend', $this.dq_1.jp() ? 'Wait for the next one!' : $this.dq_1.hl_1.equals(Phase_POSE_getInstance()) && ($this.dq_1.ml_1 - $this.dq_1.km_1 | 0) < 45 ? $this.dq_1.qo().ri_1 === 0 ? 'No more this time!' : 'Not yet!' : $this.dq_1.hl_1.equals(Phase_POSE_getInstance()) && $this.dq_1.qo().cj() > 0 && $this.dq_1.qo().fj() ? 'Again: dodge!' : $this.dq_1.bk() > 0 ? 'Player 2: \u2605 ' + $this.dq_1.bk() : $this.dq_1.hm_1 > 1 || ($this.dq_1.hm_1 > 0 && $this.sq_1) ? 'Two left? Press!' : $this.dq_1.hm_1 > 0 ? $this.dq_1.fm_1 && $this.tr_1 < 2 ? 'Keys pick the spot' : 'Two left? Press!' : 'Player 2: ruin it!');
  find('bomb').classList.toggle('nobody', $this.dq_1.hm_1 === 0 && $this.dq_1.kl_1 > 5);
  $this.ls('pips', repeat('\u25CF', $this.dq_1.qo().ri_1) + repeat('\u25CB', 3 - $this.dq_1.qo().ri_1 | 0));
  $this.ls('bomb-key', $this.tr_1 > 1 ? 'Pad 2' : $this.dq_1.fm_1 ? 'Any key' : 'B');
  var t = $this.dq_1.ml_1 / 60;
  var open = $this.dq_1.hl_1.equals(Phase_REVEAL_getInstance()) && !$this.dq_1.nl_1 && t > ($this.dq_1.so().of_1 ? 0.75 : 1.9);
  $this.ls('verdict', !open ? '' : $this.dq_1.so().fg() ? 'What a film!' : $this.dq_1.so().of_1 ? 'Perfect! +' + ($this.dq_1.so().cg() - $this.dq_1.so().dg() | 0) : $this.dq_1.kl_1 === 0 ? 'Once more!' : $this.dq_1.so().nf_1 === $this.dq_1.so().bg() ? $this.dq_1.lp() ? '\u2605 ' + $this.dq_1.kp() + ' for your friend!' : 'Photobombed!' : "Time's up! " + $this.dq_1.so().nf_1 + ' of ' + $this.dq_1.so().bg());
  var gift_0 = open ? gift($this.dq_1.ip()) : 0;
  var tmp_1;
  if (!open || t < 1.0 || !$this.dq_1.so().of_1) {
    tmp_1 = emptyList();
  } else {
    // Inline function 'kotlin.takeIf' call
    var this_0 = 'Fast! +' + $this.dq_1.so().dg();
    var tmp_2;
    if ($this.dq_1.so().dg() > 0) {
      tmp_2 = this_0;
    } else {
      tmp_2 = null;
    }
    var tmp_3 = tmp_2;
    // Inline function 'kotlin.takeIf' call
    var this_1 = '' + $this.dq_1.ip() + ' in a row! +' + gift_0;
    var tmp_4;
    if (gift_0 > 0) {
      tmp_4 = this_1;
    } else {
      tmp_4 = null;
    }
    var tmp_5 = tmp_4;
    // Inline function 'kotlin.takeIf' call
    var this_2 = 'And a ghost!';
    var tmp_6;
    if ($this.dq_1.so().eg()) {
      tmp_6 = this_2;
    } else {
      tmp_6 = null;
    }
    var tmp$ret$4 = tmp_6;
    tmp_1 = listOfNotNull([tmp_3, tmp_5, tmp$ret$4]);
  }
  var more = tmp_1;
  var theirs = open && t > 2.1 && $this.dq_1.kp() > 0 && $this.dq_1.kl_1 > 0 && $this.dq_1.so().nf_1 < $this.dq_1.so().bg();
  $this.ls('fast', theirs ? '\u2605 ' + $this.dq_1.kp() + ' for your friend!' : joinToString_0(takeLast(more, 2), '\n'));
  var tmp_7;
  if ($this.dq_1.nl_1 || $this.dq_1.pl_1) {
    tmp_7 = 'Touch to play!';
  } else {
    if (!($this.dq_1.tl_1 == null)) {
      tmp_7 = "Your friend's turn!";
    } else {
      // Inline function 'kotlin.text.isNotEmpty' call
      var this_3 = $this.dq_1.lm_1;
      if (charSequenceLength(this_3) > 0) {
        tmp_7 = $this.dq_1.lm_1;
      } else {
        if ($this.tr_1 > 0) {
          tmp_7 = 'Poke somebody, or press A!';
        } else {
          tmp_7 = 'Poke somebody to start!';
        }
      }
    }
  }
  $this.ls('go', tmp_7);
}
function best($this) {
  var tmp0_elvis_lhs = $this.dq_1.tl_1;
  var top = tmp0_elvis_lhs == null ? firstOrNull($this.eq_1.tm()) : tmp0_elvis_lhs;
  var tmp = $this;
  var tmp2_elvis_lhs = top == null ? null : top.ng_1;
  tmp.rr_1 = tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs;
  $this.sr_1 = false;
  $this.ls('event', $this.eq_1.un());
  find('best').classList.toggle('none', top == null);
  if (top == null)
    return Unit_instance;
  $this.ls('best-what', $this.dq_1.tl_1 == null ? 'Best today' : 'To beat');
  $this.ls('best-score', '\u2605 ' + ($this.dq_1.tl_1 == null ? top.ng_1 : $this.dq_1.vm()));
  $this.ls('best-name', name(top.qg_1));
  var tmp_0 = find('best-me');
  var c = tmp_0 instanceof HTMLCanvasElement ? tmp_0 : THROW_CCE();
  var p = pen(c);
  p.clearRect(0.0, 0.0, c.width, c.height);
  var look_0 = look(top.qg_1).yd(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, number(top.qg_1));
  var tmp2 = c.width / 2.0;
  var tmp4 = c.height - 8.0;
  var tmp0 = 200 / (look_0.ld_1 + 70);
  // Inline function 'kotlin.math.min' call
  var b = 200 / (look_0.nd_1 * 2.5);
  // Inline function 'blink.web.at' call
  var scale = Math.min(tmp0, b);
  p.save();
  p.translate(tmp2, tmp4);
  if (!(scale === 1.0)) {
    p.scale(scale, scale);
  }
  figure(p, look_0, act(new Manner(null, 0.0, 0.1, 9.0, 0.3), 3.0, 1.0), null);
  p.restore();
}
function sam$kotlin_Comparator$0_6(function_0) {
  this.su_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_6).c8 = function (a, b) {
  return this.su_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_6).compare = function (a, b) {
  return this.c8(a, b);
};
protoOf(sam$kotlin_Comparator$0_6).e2 = function () {
  return this.su_1;
};
protoOf(sam$kotlin_Comparator$0_6).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.e2(), other.e2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_6).hashCode = function () {
  return hashCode_0(this.e2());
};
function sam$kotlin_Comparator$0_7(function_0) {
  this.tu_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_7).c8 = function (a, b) {
  return this.tu_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_7).compare = function (a, b) {
  return this.c8(a, b);
};
protoOf(sam$kotlin_Comparator$0_7).e2 = function () {
  return this.tu_1;
};
protoOf(sam$kotlin_Comparator$0_7).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.e2(), other.e2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_7).hashCode = function () {
  return hashCode_0(this.e2());
};
function Screen$say$ref(p0) {
  return constructCallableReference(function (p0_0, p1) {
    p0.ls(p0_0, p1);
    return Unit_instance;
  }, 2, 0, 5, 'say', [p0]);
}
function Screen$live$lambda(this$0) {
  return function (it) {
    return this$0.rq_1 - it.rt_1 > 0.3;
  };
}
function Screen$live$lambda_0(this$0) {
  return function (it) {
    return this$0.rq_1 - it.vt_1 > it.wt_1;
  };
}
function Screen$guide$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = a.go_1;
  var tmp$ret$2 = b.go_1;
  return compareValues(tmp, tmp$ret$2);
}
function Screen$reveal$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = !(a.a9_1 == null);
  var tmp$ret$2 = !(b.a9_1 == null);
  return compareValues(tmp, tmp$ret$2);
}
function Screen(game, book, sound) {
  this.dq_1 = game;
  this.eq_1 = book;
  this.fq_1 = sound;
  var tmp = this;
  var tmp_0 = find('view');
  tmp.gq_1 = tmp_0 instanceof HTMLCanvasElement ? tmp_0 : THROW_CCE();
  this.hq_1 = pen(this.gq_1);
  this.iq_1 = 0.0;
  this.jq_1 = 0.0;
  this.kq_1 = null;
  this.lq_1 = emptyList();
  this.mq_1 = null;
  var tmp_1 = this;
  // Inline function 'kotlin.collections.mutableMapOf' call
  tmp_1.nq_1 = LinkedHashMap_init_$Create$();
  this.oq_1 = 0;
  this.pq_1 = 0.0;
  var tmp_2 = this;
  tmp_2.qq_1 = new Album(this.dq_1, this.fq_1, this.eq_1, Screen$say$ref(this));
  this.rq_1 = 0.0;
  this.sq_1 = window.matchMedia('(hover:none)').matches;
  this.tq_1 = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  this.uq_1 = null;
  this.vq_1 = emptyList();
  this.wq_1 = null;
  this.xq_1 = emptyList();
  this.yq_1 = false;
  var tmp_3 = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp_3.zq_1 = ArrayList_init_$Create$();
  var tmp_4 = this;
  // Inline function 'kotlin.collections.mutableMapOf' call
  tmp_4.ar_1 = LinkedHashMap_init_$Create$();
  this.br_1 = null;
  var tmp_5 = this;
  // Inline function 'kotlin.collections.mutableSetOf' call
  tmp_5.cr_1 = LinkedHashSet_init_$Create$();
  var tmp_6 = this;
  // Inline function 'kotlin.collections.mutableMapOf' call
  tmp_6.dr_1 = LinkedHashMap_init_$Create$();
  var tmp_7 = this;
  // Inline function 'kotlin.collections.mutableMapOf' call
  tmp_7.er_1 = LinkedHashMap_init_$Create$();
  var tmp_8 = this;
  // Inline function 'kotlin.collections.mutableMapOf' call
  tmp_8.fr_1 = LinkedHashMap_init_$Create$();
  var tmp_9 = this;
  // Inline function 'kotlin.collections.mutableMapOf' call
  tmp_9.gr_1 = LinkedHashMap_init_$Create$();
  this.hr_1 = new Lurk(0.0, 0.0, 0.0, -9.0);
  this.ir_1 = this.hr_1;
  this.jr_1 = null;
  this.kr_1 = null;
  this.lr_1 = false;
  var tmp_10 = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp_10.mr_1 = ArrayList_init_$Create$();
  var tmp_11 = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp_11.nr_1 = ArrayList_init_$Create$();
  this.or_1 = false;
  this.pr_1 = false;
  this.qr_1 = 0;
  this.rr_1 = 0;
  this.sr_1 = false;
  this.tr_1 = 0;
}
protoOf(Screen).ls = function (id, text) {
  if (!(this.nq_1.b4(id, text) === text)) {
    find(id).textContent = text;
  }
};
protoOf(Screen).gs = function (what) {
  switch (what.v1_1) {
    case 0:
      touched(this);
      break;
    case 1:
      this.fq_1.ht();
      break;
    case 3:
      if (!this.dq_1.nl_1) {
        this.fq_1.uu(this.dq_1.qo().bj() / 60 | 0);
      }

      break;
    case 4:
      this.kq_1 = null;
      this.oq_1 = 0;
      if (!this.dq_1.nl_1) {
        this.fq_1.vu();
      }

      break;
    case 2:
      this.fq_1.wu(look(this.dq_1.ro().nc_1));
      if (this.dq_1.qo().mi_1) {
        this.ir_1 = this.hr_1;
        this.jr_1 = this.kr_1;
        var tmp0 = this.nr_1;
        // Inline function 'kotlin.collections.plusAssign' call
        var element = new Word_0('Catch me!', bombPlace(this.dq_1.ro(), this.dq_1.qo().vi(), this.iq_1, this.jq_1, this.vq_1).go_1, this.hr_1.mt_1 - this.hr_1.nt_1 * 1.5, this.rq_1);
        tmp0.f(element);
      }

      break;
    case 5:
      this.pq_1 = this.rq_1;
      var call = find('call');
      call.classList.remove('new');
      var tmp;
      var tmp1_safe_receiver = this.dq_1.rl_1;
      if (!equals(tmp1_safe_receiver == null ? null : tmp1_safe_receiver.xi(), this.dq_1.ro().xi())) {
        tmp = true;
      } else {
        var tmp2_safe_receiver = this.dq_1.rl_1;
        tmp = !equals(tmp2_safe_receiver == null ? null : tmp2_safe_receiver.qc_1, this.dq_1.ro().qc_1);
      }

      if (tmp) {
        call.offsetWidth;
        call.classList.add('new');
      }

      this.fq_1.fl();
      break;
    case 7:
      this.qq_1.qm();
      break;
    case 8:
      this.cr_1.v2();
      this.yq_1 = false;
      best(this);
      if (ensureNotNull(document.body).getAttribute('data-page') === 'large') {
        ensureNotNull(document.body).removeAttribute('data-page');
      }

      break;
    case 6:
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
};
protoOf(Screen).cn = function (now) {
  this.rq_1 = now;
  resize(this);
  this.iq_1 = this.gq_1.width;
  this.jq_1 = this.gq_1.height;
  var key = new Triple(this.dq_1.ro(), this.iq_1, this.jq_1);
  if (!equals(this.mq_1, key)) {
    this.lq_1 = arrange(this.dq_1.ro(), this.iq_1, this.jq_1);
    this.mq_1 = key;
  }
  var tmp = ensureNotNull(document.body);
  var tmp_0;
  if (this.dq_1.nl_1) {
    tmp_0 = 'title';
  } else {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp_0 = this.dq_1.hl_1.u1_1.toLowerCase();
  }
  tmp.setAttribute('data-phase', tmp_0);
  ensureNotNull(document.body).classList.toggle('demo', this.dq_1.nl_1);
  ensureNotNull(document.body).classList.toggle('parade', this.dq_1.pl_1);
  ensureNotNull(document.body).classList.toggle('first', this.dq_1.kl_1 === 0);
  switch (this.dq_1.hl_1.v1_1) {
    case 0:
    case 1:
      if (this.dq_1.pl_1) {
        parade(this);
      } else {
        live(this);
      }

      break;
    case 2:
      reveal(this, this.dq_1.ml_1 / 60);
      break;
    case 3:
      this.qq_1.cn(now);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  texts(this);
};
protoOf(Screen).yr = function (finger, on, px, py) {
  var tmp0 = this.gr_1;
  // Inline function 'kotlin.also' call
  var this_0 = new Rub(px * this.iq_1 / window.innerWidth, py * this.jq_1 / window.innerHeight);
  if (!(on == null)) {
    // Inline function 'kotlin.collections.plusAssign' call
    this_0.nu_1.f(on);
  }
  // Inline function 'kotlin.collections.set' call
  tmp0.b4(finger, this_0);
  var tmp0_safe_receiver = on instanceof Someone ? on : null;
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.lj_1;
  var tmp;
  if (tmp1_elvis_lhs == null) {
    return false;
  } else {
    tmp = tmp1_elvis_lhs;
  }
  var g = tmp;
  var tmp_0;
  var tmp_1;
  if (!this.dq_1.hl_1.equals(Phase_POSE_getInstance())) {
    tmp_1 = true;
  } else {
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    var this_1 = this.dr_1;
    tmp_1 = (isInterface(this_1, KtMap) ? this_1 : THROW_CCE()).q1(g);
  }
  if (tmp_1) {
    tmp_0 = true;
  } else {
    tmp_0 = !missing(this.dq_1.ro(), g, this.dq_1.qo().vi());
  }
  if (tmp_0)
    return false;
  var tmp0_0 = this.vq_1;
  var tmp$ret$6;
  $l$block: {
    // Inline function 'kotlin.collections.first' call
    var _iterator__ex2g4s = tmp0_0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element.fo_1 === g) {
        tmp$ret$6 = element;
        break $l$block;
      }
    }
    throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
  }
  var p = tmp$ret$6;
  var x = px * this.iq_1 / window.innerWidth;
  var y = py * this.jq_1 / window.innerHeight;
  var tmp0_1 = this.dr_1;
  // Inline function 'kotlin.collections.set' call
  var value = new Held(p.go_1 - x, p.ho_1 - y, p.go_1, x, y);
  tmp0_1.b4(g, value);
  // Inline function 'kotlin.collections.set' call
  this.er_1.b4(finger, g);
  this.fq_1.jt();
  return true;
};
protoOf(Screen).zr = function (finger, px, py) {
  var x = px * this.iq_1 / window.innerWidth;
  var y = py * this.jq_1 / window.innerHeight;
  var tmp0_elvis_lhs = this.er_1.s1(finger);
  var tmp1_safe_receiver = this.dr_1.s1(tmp0_elvis_lhs == null ? -1 : tmp0_elvis_lhs);
  if (tmp1_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    tmp1_safe_receiver.fu_1 = x;
    tmp1_safe_receiver.gu_1 = y;
    return emptyList();
  }
  var tmp2_elvis_lhs = this.gr_1.s1(finger);
  var tmp;
  if (tmp2_elvis_lhs == null) {
    return emptyList();
  } else {
    tmp = tmp2_elvis_lhs;
  }
  var rub = tmp;
  var swept = this.dq_1.hl_1.equals(Phase_POSE_getInstance()) ? sweep(this, rub, x, y) : emptyList();
  var tmp_0 = rub;
  var tmp_1 = rub.mu_1;
  var tmp0 = x - rub.ku_1;
  // Inline function 'kotlin.math.hypot' call
  var y_0 = y - rub.lu_1;
  tmp_0.mu_1 = tmp_1 + hypot(tmp0, y_0);
  rub.ku_1 = x;
  rub.lu_1 = y;
  if (!get_messy(this.dq_1.ro()) || !this.dq_1.hl_1.equals(Phase_POSE_getInstance()))
    return swept;
  var tmp0_0 = this.vq_1;
  var tmp$ret$3;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0_0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp_2;
      if (this.dq_1.qo().ij(element.fo_1) > 0) {
        // Inline function 'kotlin.let' call
        var destruct = spot_0(this.dq_1.ro(), element, this.xq_1.k(element.fo_1));
        var gx = destruct.b9();
        var gy = destruct.c9();
        var r = destruct.yb();
        tmp_2 = near(this, x - gx, y - gy, r * 1.3);
      } else {
        tmp_2 = false;
      }
      if (tmp_2) {
        tmp$ret$3 = element;
        break $l$block;
      }
    }
    tmp$ret$3 = null;
  }
  var tmp3_elvis_lhs = tmp$ret$3;
  var tmp_3;
  if (tmp3_elvis_lhs == null) {
    return emptyList();
  } else {
    tmp_3 = tmp3_elvis_lhs;
  }
  var p = tmp_3;
  if (rub.mu_1 < spot_0(this.dq_1.ro(), p, this.xq_1.k(p.fo_1)).xb_1 * 0.8)
    return emptyList();
  rub.mu_1 = 0.0;
  return listOf(new Pigeon(p.fo_1));
};
protoOf(Screen).as = function (finger) {
  // Inline function 'kotlin.collections.minusAssign' call
  this.gr_1.c4(finger);
  var tmp0_elvis_lhs = this.er_1.c4(finger);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return null;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var g = tmp;
  var tmp1_elvis_lhs = this.dr_1.c4(g);
  var tmp_0;
  if (tmp1_elvis_lhs == null) {
    return null;
  } else {
    tmp_0 = tmp1_elvis_lhs;
  }
  var h = tmp_0;
  var tmp0 = this.lq_1;
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.first' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element.fo_1 === g) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
  }
  var home = tmp$ret$1;
  var x = h.fu_1 + h.cu_1;
  var tmp0_0 = this.fr_1;
  var tmp0_1 = h.gu_1 + h.du_1;
  // Inline function 'kotlin.math.min' call
  var b = home.ho_1;
  var tmp$ret$3 = Math.min(tmp0_1, b);
  // Inline function 'kotlin.collections.set' call
  var value = new Move(x, tmp$ret$3, this.rq_1);
  tmp0_0.b4(g, value);
  // Inline function 'kotlin.math.abs' call
  var x_0 = x - h.eu_1;
  var tmp_1 = Math.abs(x_0);
  // Inline function 'kotlin.math.abs' call
  var x_1 = home.go_1 - h.eu_1;
  if (tmp_1 > Math.abs(x_1) * 0.55)
    this.dq_1.nm_1 = true;
  if (!get_shy(this.dq_1.ro()))
    return new Someone(g);
  var tmp_2;
  // Inline function 'kotlin.math.abs' call
  var x_2 = x - h.eu_1;
  if (Math.abs(x_2) > 60 * home.io_1) {
    var tmp0_2 = this.lq_1;
    var tmp$ret$8;
    $l$block_1: {
      // Inline function 'kotlin.collections.any' call
      var tmp_3;
      if (isInterface(tmp0_2, Collection)) {
        tmp_3 = tmp0_2.j();
      } else {
        tmp_3 = false;
      }
      if (tmp_3) {
        tmp$ret$8 = false;
        break $l$block_1;
      }
      var _iterator__ex2g4s_0 = tmp0_2.g();
      while (_iterator__ex2g4s_0.h()) {
        var element_0 = _iterator__ex2g4s_0.i();
        var tmp_4;
        // Inline function 'kotlin.math.abs' call
        var x_3 = x - element_0.go_1;
        var tmp0_3 = Math.abs(x_3);
        // Inline function 'kotlin.math.abs' call
        var x_4 = h.fu_1 - element_0.go_1;
        // Inline function 'kotlin.math.min' call
        var b_0 = Math.abs(x_4);
        if (Math.min(tmp0_3, b_0) < 60 * element_0.io_1) {
          tmp_4 = missing(this.dq_1.ro(), element_0.fo_1, this.dq_1.qo().vi());
        } else {
          tmp_4 = false;
        }
        if (tmp_4) {
          tmp$ret$8 = true;
          break $l$block_1;
        }
      }
      tmp$ret$8 = false;
    }
    tmp_2 = tmp$ret$8;
  } else {
    tmp_2 = false;
  }
  var there = tmp_2;
  var tmp_5;
  if (there || (x - h.eu_1) / (home.go_1 - h.eu_1) > 0.55) {
    tmp_5 = new Someone(g);
  } else {
    // Inline function 'kotlin.also' call
    this.fq_1.et(this.dq_1.ro().lc_1.k(g).zc_1);
    tmp_5 = null;
  }
  return tmp_5;
};
protoOf(Screen).xr = function (px, py) {
  var x = px * this.iq_1 / window.innerWidth;
  var y = py * this.jq_1 / window.innerHeight;
  var tmp0 = this.mr_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var element = new Pow(x, y, this.rq_1);
  tmp0.f(element);
  this.pr_1 = false;
  if (!(this.wq_1 === this.dq_1.ro()) || (!this.dq_1.hl_1.equals(Phase_TITLE_getInstance()) && !this.dq_1.hl_1.equals(Phase_POSE_getInstance())))
    return null;
  var shot = this.dq_1.qo().vi();
  var bomber = shot.wf() && this.dq_1.qo().cj() >= 14 ? spot_0(this.dq_1.ro(), bombPlace(this.dq_1.ro(), shot, this.iq_1, this.jq_1, this.vq_1), bombFace(shot)) : null;
  var _iterator__ex2g4s = this.dq_1.qo().gj().g();
  while (_iterator__ex2g4s.h()) {
    var w = _iterator__ex2g4s.i();
    if (w.ph_1 > 0.4) {
      // Inline function 'kotlin.let' call
      var destruct = spot(w, this.dq_1.ro(), this.vq_1, this.xq_1);
      var bx = destruct.b9();
      var by = destruct.c9();
      var r = destruct.yb();
      var tmp;
      if (!(bomber == null)) {
        var tmp_0 = x - bomber.vb_1;
        var tmp_1 = y - bomber.wb_1;
        var tmp0_0 = x - bx;
        // Inline function 'kotlin.math.hypot' call
        var y_0 = y - by;
        var tmp$ret$3 = hypot(tmp0_0, y_0);
        tmp = near(this, tmp_0, tmp_1, tmp$ret$3);
      } else {
        tmp = false;
      }
      var closer = tmp;
      if (near(this, x - bx, y - by, r * 1.35) && !closer) {
        if (!this.dq_1.qo().hj(w.oh_1)) {
          var tmp0_safe_receiver = meant(this, x, y);
          if (tmp0_safe_receiver == null)
            null;
          else {
            // Inline function 'kotlin.let' call
            return tmp0_safe_receiver;
          }
        }
        return new Pigeon(w.oh_1);
      }
    }
  }
  if (!(bomber == null) && !this.dq_1.qo().ni_1) {
    // Inline function 'kotlin.let' call
    var bx_0 = bomber.b9();
    var by_0 = bomber.c9();
    var r_0 = bomber.yb();
    var tmp_2;
    var tmp_3;
    // Inline function 'kotlin.math.abs' call
    var x_0 = x - bx_0;
    if (Math.abs(x_0) < r_0 * 1.35) {
      tmp_3 = y > by_0 - r_0 * 1.4;
    } else {
      tmp_3 = false;
    }
    if (tmp_3) {
      var tmp0_1 = x - bx_0;
      // Inline function 'kotlin.math.hypot' call
      var y_1 = y - by_0;
      var tmp_4 = hypot(tmp0_1, y_1);
      var tmp0_2 = x - this.ir_1.lt_1;
      // Inline function 'kotlin.math.hypot' call
      var y_2 = y - this.ir_1.mt_1;
      tmp_2 = tmp_4 < hypot(tmp0_2, y_2);
    } else {
      tmp_2 = false;
    }
    if (tmp_2)
      return Bomber_instance;
  }
  var tmp_5;
  var tmp_6;
  if (this.rq_1 - this.ir_1.ot_1 < 0.5) {
    // Inline function 'kotlin.math.abs' call
    var x_1 = x - this.ir_1.lt_1;
    tmp_6 = Math.abs(x_1) < this.ir_1.nt_1 * 1.35;
  } else {
    tmp_6 = false;
  }
  if (tmp_6) {
    tmp_5 = y > this.ir_1.mt_1 - this.ir_1.nt_1 * 1.4;
  } else {
    tmp_5 = false;
  }
  if (tmp_5)
    return meant(this, x, y);
  if (shot.wf() && bomber == null) {
    var tmp0_safe_receiver_0 = someone(this, x, y);
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver_0;
    }
  }
  if (shot.wf()) {
    var _destruct__k2r9zo = bomber == null ? spot_0(this.dq_1.ro(), bombPlace(this.dq_1.ro(), shot, this.iq_1, this.jq_1, this.vq_1), bombFace(shot)) : bomber;
    var bx_1 = _destruct__k2r9zo.b9();
    var by_1 = _destruct__k2r9zo.c9();
    var r_1 = _destruct__k2r9zo.yb();
    var tmp_7;
    // Inline function 'kotlin.math.abs' call
    var x_2 = x - bx_1;
    if (Math.abs(x_2) < r_1 * 1.35) {
      tmp_7 = y > by_1 - r_1 * 1.4;
    } else {
      tmp_7 = false;
    }
    if (tmp_7) {
      var tmp_8;
      if (this.dq_1.qo().ni_1) {
        var tmp2_elvis_lhs = meant(this, x, y);
        tmp_8 = tmp2_elvis_lhs == null ? Bomber_instance : tmp2_elvis_lhs;
      } else {
        tmp_8 = Bomber_instance;
      }
      return tmp_8;
    }
  } else {
    // Inline function 'kotlin.let' call
    var it = this.hr_1;
    var tmp_9;
    var tmp_10;
    if (this.rq_1 - it.ot_1 < 0.45) {
      // Inline function 'kotlin.math.abs' call
      var x_3 = x - it.lt_1;
      tmp_10 = Math.abs(x_3) < it.nt_1 * 1.35;
    } else {
      tmp_10 = false;
    }
    if (tmp_10) {
      tmp_9 = y > it.mt_1 - it.nt_1 * 1.4;
    } else {
      tmp_9 = false;
    }
    if (tmp_9) {
      var tmp3_elvis_lhs = meant(this, x, y);
      return tmp3_elvis_lhs == null ? Bomber_instance : tmp3_elvis_lhs;
    }
  }
  return someone(this, x, y);
};
protoOf(Screen).hs = function () {
  var shot = this.dq_1.qo().vi();
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.vq_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (!(flaw(this.dq_1.ro(), element.fo_1, shot) == null)) {
      destination.f(element);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var _iterator__ex2g4s_0 = destination.g();
  while (_iterator__ex2g4s_0.h()) {
    var item = _iterator__ex2g4s_0.i();
    var _destruct__k2r9zo = spot_0(this.dq_1.ro(), item, this.xq_1.k(item.fo_1));
    var x = _destruct__k2r9zo.b9();
    var y = _destruct__k2r9zo.c9();
    var r = _destruct__k2r9zo.yb();
    var up = hidden(this, item) ? r * 0.5 : 0.0;
    var o = {};
    o.x = coerceIn(x, 4.0, this.iq_1 - 4) * window.innerWidth / this.iq_1;
    o.y = (y - up) * window.innerHeight / this.jq_1;
    o.guest = item.fo_1;
    o.flaw = ensureNotNull(flaw(this.dq_1.ro(), item.fo_1, shot)).zf_1;
    var tmp;
    if (get_shy(this.dq_1.ro())) {
      var tmp0_0 = this.lq_1;
      var tmp$ret$6;
      $l$block: {
        // Inline function 'kotlin.collections.first' call
        var _iterator__ex2g4s_1 = tmp0_0.g();
        while (_iterator__ex2g4s_1.h()) {
          var element_0 = _iterator__ex2g4s_1.i();
          if (element_0.fo_1 === item.fo_1) {
            tmp$ret$6 = element_0;
            break $l$block;
          }
        }
        throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
      }
      tmp = tmp$ret$6.go_1 * window.innerWidth / this.iq_1;
    } else {
      tmp = null;
    }
    o.to = tmp;
    destination_0.f(o);
  }
  // Inline function 'kotlin.let' call
  var tmp$ret$9;
  $l$block_0: {
    if (!shot.wf()) {
      tmp$ret$9 = destination_0;
      break $l$block_0;
    }
    var _destruct__k2r9zo_0 = spot_0(this.dq_1.ro(), bombPlace(this.dq_1.ro(), shot, this.iq_1, this.jq_1, this.vq_1), bombFace(shot));
    var x_0 = _destruct__k2r9zo_0.b9();
    var y_0 = _destruct__k2r9zo_0.c9();
    var o_0 = {};
    o_0.x = x_0 * window.innerWidth / this.iq_1;
    o_0.y = y_0 * window.innerHeight / this.jq_1;
    o_0.guest = -1;
    o_0.flaw = Flaw_BOMB_getInstance().zf_1;
    tmp$ret$9 = plus(listOf(o_0), destination_0);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  var this_0 = tmp$ret$9;
  return copyToArray(this_0);
};
protoOf(Screen).is = function () {
  // Inline function 'kotlin.collections.map' call
  var this_0 = this.vq_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var _destruct__k2r9zo = spot_0(this.dq_1.ro(), item, this.xq_1.k(item.fo_1));
    var x = _destruct__k2r9zo.b9();
    var y = _destruct__k2r9zo.c9();
    var r = _destruct__k2r9zo.yb();
    var o = {};
    o.x = x * window.innerWidth / this.iq_1;
    o.y = y * window.innerHeight / this.jq_1;
    o.r = r / 1.22 * window.innerWidth / this.iq_1;
    o.away = away_0(this.dq_1.ro(), item.fo_1, this.dq_1.qo().vi()) > 0;
    o.hidden = hidden(this, item);
    destination.f(o);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  return copyToArray(destination);
};
protoOf(Screen).wr = function (n) {
  var tmp0 = this.vq_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element.ko_1 === n && this.wq_1 === this.dq_1.ro()) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  var tmp0_elvis_lhs = tmp$ret$0;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return null;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var p = tmp;
  var _destruct__k2r9zo = spot_0(this.dq_1.ro(), p, this.xq_1.k(p.fo_1));
  var x = _destruct__k2r9zo.b9();
  var y = _destruct__k2r9zo.c9();
  var r = _destruct__k2r9zo.yb();
  var tmp0_0 = this.mr_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var element_0 = new Pow(x, y + r * 0.2, this.rq_1);
  tmp0_0.f(element_0);
  return this.dq_1.qo().vi().uf_1.r(p.fo_1) ? new Pigeon(p.fo_1) : new Someone(p.fo_1);
};
protoOf(Screen).vr = function (by) {
  this.or_1 = true;
  this.pr_1 = true;
  var tmp = this;
  var tmp0 = this.qr_1 + by | 0;
  // Inline function 'kotlin.mod' call
  var other = this.vq_1.l();
  var r = tmp0 % other | 0;
  tmp.qr_1 = r + (other & ((r ^ other) & (r | (-r | 0))) >> 31) | 0;
};
protoOf(Screen).ur = function () {
  this.or_1 = true;
  if (!this.pr_1) {
    this.vr(0);
  }
  return this.dq_1.qo().cj() > 0 ? Bomber_instance : this.wr(this.qr_1 + 1 | 0);
};
function Screen$news$ref(p0) {
  return constructCallableReference(function (p0_0) {
    p0.gs(p0_0);
    return Unit_instance;
  }, 1, 0, 6, 'news', [p0]);
}
function get_CHOIR() {
  _init_properties_Sound_kt__1tl5i5();
  return CHOIR;
}
var CHOIR;
function prepare($this) {
  var press = $this.xk_1.createDynamicsCompressor();
  $this.yk_1.gain.value = $this.al_1 ? 0 : 0.8;
  $this.yk_1.connect(press);
  press.connect($this.xk_1.destination);
  var tmp = $this.xk_1.sampleRate;
  var rate = (!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE();
  $this.zk_1 = $this.xk_1.createBuffer(1, rate, rate);
  var data = $this.zk_1.getChannelData(0);
  var inductionVariable = 0;
  if (inductionVariable < rate)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      data[i] = Default_getInstance().ea() * 2 - 1;
    }
     while (inductionVariable < rate);
  var _iterator__ex2g4s = listOf_0(['pointerdown', 'keydown']).g();
  while (_iterator__ex2g4s.h()) {
    var e = _iterator__ex2g4s.i();
    var tmp_0 = window;
    tmp_0.addEventListener(e, Sound$prepare$lambda($this));
  }
}
function _get_now__e6dlkr($this) {
  var tmp = $this.xk_1.currentTime;
  return (!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE();
}
function hertz($this, key) {
  // Inline function 'kotlin.math.pow' call
  var x = (key - 69) / 12;
  return 440 * Math.pow(2.0, x);
}
function key_1($this, look) {
  var tmp0 = get_CHOIR();
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.minBy' call
    var iterator = tmp0.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var minElem = iterator.i();
    if (!iterator.h()) {
      tmp$ret$0 = minElem;
      break $l$block;
    }
    // Inline function 'kotlin.math.abs' call
    var x = minElem - (90 - look.ld_1 * 0.165);
    var minValue = Math.abs(x);
    do {
      var e = iterator.i();
      // Inline function 'kotlin.math.abs' call
      var x_0 = e - (90 - look.ld_1 * 0.165);
      var v = Math.abs(x_0);
      if (compareTo(minValue, v) > 0) {
        minElem = e;
        minValue = v;
      }
    }
     while (iterator.h());
    tmp$ret$0 = minElem;
  }
  return tmp$ret$0;
}
function gain($this, into) {
  into = into === VOID ? $this.yk_1 : into;
  // Inline function 'blink.web.Sound.made' call
  var node = $this.xk_1.createGain();
  node.gain.value = 0;
  node.connect(into);
  return node;
}
function swell($this, at, long, loud, soft) {
  soft = soft === VOID ? 0.01 : soft;
  // Inline function 'blink.web.Sound.made' call
  var node = gain($this);
  node.gain.setValueAtTime(0, at);
  node.gain.linearRampToValueAtTime(loud, at + soft);
  var tmp0 = at + soft;
  // Inline function 'kotlin.comparisons.maxOf' call
  var b = at + long * 0.55;
  var tmp$ret$2 = Math.max(tmp0, b);
  node.gain.setValueAtTime(loud, tmp$ret$2);
  node.gain.linearRampToValueAtTime(0, at + long);
  return node;
}
function filter($this, type, pitch, q, into) {
  // Inline function 'blink.web.Sound.made' call
  var node = $this.xk_1.createBiquadFilter();
  node.type = type;
  node.frequency.value = pitch;
  node.Q.value = q;
  node.connect(into);
  return node;
}
function wave($this, type, pitch, at, long, into) {
  // Inline function 'blink.web.Sound.made' call
  var node = $this.xk_1.createOscillator();
  node.type = type;
  node.frequency.setValueAtTime(pitch, at);
  node.connect(into);
  node.start(at);
  node.stop(at + long + 0.05);
  return node;
}
function air($this, at, long, loud, from, to, q, soft) {
  q = q === VOID ? 1.0 : q;
  soft = soft === VOID ? 0.005 : soft;
  var source = $this.xk_1.createBufferSource();
  source.buffer = $this.zk_1;
  source.loop = true;
  var band = filter($this, 'bandpass', from, q, swell($this, at, long, loud, soft));
  band.frequency.setValueAtTime(from, at);
  band.frequency.exponentialRampToValueAtTime(to, at + long);
  source.connect(band);
  source.start(at, Default_getInstance().ea());
  source.stop(at + long + 0.05);
}
function Vowel(a, b, c) {
  this.xu_1 = a;
  this.yu_1 = b;
  this.zu_1 = c;
}
function mouth_0($this, vowel, size, into) {
  var throat = $this.xk_1.createGain();
  var _iterator__ex2g4s = listOf_0([new Triple(vowel.xu_1, 6.0, 1.0), new Triple(vowel.yu_1, 11.0, 0.7), new Triple(vowel.zu_1, 12.0, 0.4)]).g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var f = _destruct__k2r9zo.b9();
    var q = _destruct__k2r9zo.c9();
    var g = _destruct__k2r9zo.yb();
    var level = $this.xk_1.createGain();
    level.gain.value = g;
    level.connect(into);
    throat.connect(filter($this, 'bandpass', f * size, q, level));
  }
  return throat;
}
function size_0($this, look) {
  return 1.28 - look.ld_1 * 0.0014;
}
function say($this, look, vowel, at, long, loud, from, to) {
  var o = wave($this, 'sawtooth', hertz($this, key_1($this, look) + from), at, long, mouth_0($this, vowel, size_0($this, look), swell($this, at, long, loud, 0.03)));
  o.frequency.exponentialRampToValueAtTime(hertz($this, key_1($this, look) + to), at + long);
}
function pluck($this, key, at, loud) {
  loud = loud === VOID ? 0.3 : loud;
  wave($this, 'triangle', hertz($this, key), at, 0.4, swell($this, at, 0.4, loud, 0.003));
  wave($this, 'sine', hertz($this, key + 12.0), at, 0.2, swell($this, at, 0.2, loud * 0.4, 0.002));
}
function Sound$prepare$lambda(this$0) {
  return function (it) {
    this$0.xk_1.resume();
    return Unit_instance;
  };
}
function Sound() {
  this.xk_1 = function () {
    try {
      return new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      return null;
    }
  }();
  var tmp = this;
  var tmp0_safe_receiver = this.xk_1;
  tmp.yk_1 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.createGain();
  this.zk_1 = null;
  this.al_1 = !(Store_getInstance().kn('blink.muted') == null);
  if (this.xk_1 != null) {
    prepare(this);
  }
  this.bl_1 = new Vowel(300.0, 2300.0, 3000.0);
  this.cl_1 = new Vowel(760.0, 1250.0, 2550.0);
  this.dl_1 = new Vowel(480.0, 900.0, 2500.0);
  this.el_1 = new Vowel(560.0, 1100.0, 2450.0);
}
protoOf(Sound).ms = function (value) {
  this.al_1 = value;
  Store_getInstance().tn('blink.muted', value ? '1' : null);
  if (this.xk_1 != null) {
    this.yk_1.gain.setTargetAtTime(value ? 0 : 0.8, this.xk_1.currentTime, 0.02);
  }
};
protoOf(Sound).vu = function () {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      var t = _get_now__e6dlkr(this);
      air(this, t, 0.03, 0.9, 2600.0, 1800.0, 1.2, 0.001);
      air(this, t + 0.07, 0.05, 0.7, 1500.0, 900.0, 1.2, 0.001);
      air(this, t + 0.02, 0.35, 0.12, 5000.0, 8000.0, 0.7, 0.02);
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
protoOf(Sound).ks = function (kind, look, loud) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      var t = _get_now__e6dlkr(this);
      switch (kind.v1_1) {
        case 1:
          say(this, look, this.cl_1, t, 0.32, 0.5 * loud, 0.0, 3.0);
          break;
        case 2:
          say(this, look, this.cl_1, t, 0.62, 0.7 * loud, 2.0, 9.0);
          break;
        case 0:
          say(this, look, this.cl_1, t, 1.1, 0.9 * loud, 10.0, 6.0);
          say(this, look, this.cl_1, t, 1.1, 0.5 * loud, 10.4, 5.5);
          break;
        case 3:
          air(this, t, 0.34, 1.0 * loud, 2400.0, 900.0, 0.6);
          say(this, look, this.dl_1, t + 0.03, 0.26, 0.8 * loud, 5.0, -5.0);
          break;
        case 4:
          air(this, t, 0.05, 1.0 * loud, 1800.0, 700.0, 0.8, 0.001);
          wave(this, 'sine', 620.0, t, 0.08, swell(this, t, 0.08, 0.6 * loud, 0.001)).frequency.exponentialRampToValueAtTime(140, t + 0.07);
          break;
        case 5:
          wave(this, 'triangle', hertz(this, key_1(this, look) - 5), t, 0.2, swell(this, t, 0.2, 0.16 * loud)).frequency.exponentialRampToValueAtTime(hertz(this, key_1(this, look) + 6), t + 0.18);
          break;
        case 6:
          say(this, look, this.dl_1, t, 1.7, 0.34 * loud, 5.0, -6.0);
          break;
        case 7:
          say(this, look, listOf_0([this.cl_1, this.dl_1, this.el_1, this.bl_1]).k(Default_getInstance().t(4)), t, 0.13, 0.26 * loud, Default_getInstance().fa(-2.0, 4.0), Default_getInstance().fa(-3.0, 2.0));
          break;
        case 9:
          air(this, t, 0.5, 0.35 * loud, 320.0, 520.0, 3.0, 0.15);
          air(this, t + 0.7, 0.4, 0.12 * loud, 1900.0, 1300.0, 5.0, 0.1);
          break;
        case 10:
          air(this, t, 0.07, 0.4 * loud, 3200.0, 5200.0, 0.8);
          say(this, look, this.bl_1, t + 0.04, 0.42, 0.9 * loud, -2.0, 0.0);
          break;
        case 11:
          air(this, t, 0.05, 0.12 * loud, 1800.0, 1400.0, 1.0);
          say(this, look, this.cl_1, t + 0.02, 0.11, 0.3 * loud, 5.0, 2.0);
          break;
        case 12:
          say(this, look, this.el_1, t, 0.3, 0.3 * loud, -7.0, -9.0);
          break;
        case 8:
          say(this, look, this.el_1, t, 0.45, 0.3 * loud, 1.0, -4.0);
          break;
        default:
          noWhenBranchMatchedException();
          break;
      }
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
protoOf(Sound).ht = function () {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      var t = _get_now__e6dlkr(this);
      var inductionVariable = 0;
      if (inductionVariable <= 4)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          air(this, t + i * 0.075, 0.05, 0.35, 900.0, 500.0, 0.8);
        }
         while (inductionVariable <= 4);
      var inductionVariable_0 = 0;
      if (inductionVariable_0 <= 1)
        do {
          var i_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          wave(this, 'sine', 420.0, t + 0.1 + i_0 * 0.26, 0.22, swell(this, t + 0.1 + i_0 * 0.26, 0.22, 0.2, 0.05)).frequency.linearRampToValueAtTime(350, t + 0.32 + i_0 * 0.26);
        }
         while (inductionVariable_0 <= 1);
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
protoOf(Sound).js = function () {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      var t = _get_now__e6dlkr(this);
      air(this, t, 0.02, 0.6, 3200.0, 2200.0, 1.5, 0.001);
      wave(this, 'square', 118.0, t, 0.12, swell(this, t, 0.12, 0.06));
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
protoOf(Sound).et = function (look) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      say(this, look, this.el_1, _get_now__e6dlkr(this), 0.09, 0.6, 3.0, 5.0);
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
protoOf(Sound).it = function (n) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      pluck(this, listOf_0([76, 79, 83, 86, 88, 91, 95]).k(coerceIn_0(n, 0, 6)), _get_now__e6dlkr(this), 0.16);
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
protoOf(Sound).ft = function (look, part) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      say(this, look, part < 0.4 ? this.el_1 : this.bl_1, _get_now__e6dlkr(this), 0.1, 0.8, 4.0 + 8 * part, 8.0 + 8 * part);
      pluck(this, numberToInt(72 + 14 * part), _get_now__e6dlkr(this), 0.16);
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
protoOf(Sound).gt = function (look) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      say(this, look, this.el_1, _get_now__e6dlkr(this), 0.1, 0.9, 4.0, 5.0);
      say(this, look, this.bl_1, _get_now__e6dlkr(this) + 0.09, 0.3, 1.0, 5.0, -4.0);
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
protoOf(Sound).kt = function () {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      var t = _get_now__e6dlkr(this);
      wave(this, 'sine', 520.0, t, 0.16, swell(this, t, 0.16, 0.7, 0.002)).frequency.exponentialRampToValueAtTime(150, t + 0.14);
      air(this, t, 0.03, 0.7, 1200.0, 600.0, 1.0, 0.001);
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
protoOf(Sound).uu = function (left) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      if (left < 4) {
        pluck(this, left === 1 ? 84 : 77, _get_now__e6dlkr(this), 0.3);
      } else {
        pluck(this, 65, _get_now__e6dlkr(this), 0.12);
      }
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
protoOf(Sound).qu = function () {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      var t = _get_now__e6dlkr(this);
      var o = wave(this, 'sine', 420.0, t, 1.0, swell(this, t, 1.0, 0.24, 0.2));
      o.frequency.linearRampToValueAtTime(640, t + 0.4);
      o.frequency.linearRampToValueAtTime(330, t + 1.0);
      // Inline function 'blink.web.Sound.made' call
      var node = this.xk_1.createGain();
      node.gain.value = 22;
      node.connect(o.frequency);
      wave(this, 'sine', 6.0, t, 1.0, node);
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
protoOf(Sound).ou = function () {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      var t = _get_now__e6dlkr(this);
      var iterator = listOf_0([58, 57, 56, 55]).g();
      var index = 0;
      while (iterator.h()) {
        var i = index;
        index = index + 1 | 0;
        var k = iterator.i();
        var long = i === 3 ? 0.55 : 0.16;
        var o = wave(this, 'sawtooth', hertz(this, k - 12.0), t + i * 0.17, long, filter(this, 'lowpass', 900.0, 3.0, swell(this, t + i * 0.17, long, 0.34, 0.02)));
        if (i === 3) {
          o.frequency.linearRampToValueAtTime(hertz(this, k - 13.5), t + i * 0.17 + long);
        }
      }
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
protoOf(Sound).jt = function () {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      var t = _get_now__e6dlkr(this);
      var inductionVariable = 0;
      if (inductionVariable <= 2)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          wave(this, 'sine', 1500.0 + imul_0(i, 130), t + i * 0.09, 0.08, swell(this, t + i * 0.09, 0.08, 0.07, 0.01)).frequency.linearRampToValueAtTime(1900.0 + imul_0(i, 130), t + i * 0.09 + 0.08);
        }
         while (inductionVariable <= 2);
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
protoOf(Sound).ru = function (n) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      pluck(this, listOf_0([72, 74, 76, 79, 81, 84, 86, 88]).k(n % 8 | 0), _get_now__e6dlkr(this), 0.2);
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
protoOf(Sound).pu = function (group) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      var t = _get_now__e6dlkr(this);
      var iterator = listOf_0([60, 64, 67, 72]).g();
      var index = 0;
      while (iterator.h()) {
        var i = index;
        index = index + 1 | 0;
        var k = iterator.i();
        pluck(this, k, t + i * 0.08, 0.34);
      }
      var _iterator__ex2g4s = listOf_0([64, 67, 72, 76]).g();
      while (_iterator__ex2g4s.h()) {
        var k_0 = _iterator__ex2g4s.i();
        pluck(this, k_0, t + 0.36, 0.26);
      }
      var _iterator__ex2g4s_0 = group.lc_1.g();
      while (_iterator__ex2g4s_0.h()) {
        var g = _iterator__ex2g4s_0.i();
        say(this, g.zc_1, this.cl_1, t + 0.36 + g.ad_1.vc_1 * 0.12, 0.6, 1.2 / (group.lc_1.l() + 3 | 0), 4.0, -1.0);
      }
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
protoOf(Sound).wu = function (look) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      var inductionVariable = 0;
      if (inductionVariable <= 3)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          say(this, look, this.bl_1, _get_now__e6dlkr(this) + i * 0.1, 0.08, 0.6, 9.0 - i, 6.0 - i);
        }
         while (inductionVariable <= 3);
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
protoOf(Sound).fl = function () {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      air(this, _get_now__e6dlkr(this), 0.28, 0.25, 700.0, 2600.0, 0.8, 0.08);
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
protoOf(Sound).bn = function (look) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      say(this, look, this.el_1, _get_now__e6dlkr(this), 0.16, 0.5, 0.0, 1.0);
      say(this, look, this.dl_1, _get_now__e6dlkr(this) + 0.17, 0.42, 0.6, 5.0, 1.0);
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
protoOf(Sound).rm = function () {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'blink.web.Sound.safely' call
    if (this.xk_1 == null || this.xk_1.state != 'running') {
      tmp$ret$0 = Unit_instance;
      break $l$block;
    }
    try {
      var t = _get_now__e6dlkr(this);
      var iterator = listOf_0([60, 67, 64, 67, 65, 69, 67, 71, 72, 0, 67, 0, 72]).g();
      var index = 0;
      while (iterator.h()) {
        var i = index;
        index = index + 1 | 0;
        var k = iterator.i();
        if (k > 0) {
          pluck(this, k, t + i * 0.15, 0.24);
        }
      }
    } catch ($p) {
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
      } else {
        throw $p;
      }
    }
    tmp$ret$0 = Unit_instance;
  }
  return tmp$ret$0;
};
var properties_initialized_Sound_kt_kf8m1r;
function _init_properties_Sound_kt__1tl5i5() {
  if (!properties_initialized_Sound_kt_kf8m1r) {
    properties_initialized_Sound_kt_kf8m1r = true;
    CHOIR = listOf_0([45, 52, 57, 61, 64, 69, 73, 76]);
  }
}
function staff(game, book, screen) {
  var body = ensureNotNull(document.body);
  var tmp = find('staff-event');
  var event = tmp instanceof HTMLInputElement ? tmp : THROW_CCE();
  var tmp_0 = find('staff-lock');
  var lock = tmp_0 instanceof HTMLInputElement ? tmp_0 : THROW_CCE();
  var tmp_1 = find('ask-key');
  var key = tmp_1 instanceof HTMLInputElement ? tmp_1 : THROW_CCE();
  var hold = {_v: 0};
  var tmp_2 = find('gear');
  tmp_2.addEventListener('pointerdown', staff$lambda(hold, key, book, event, lock, screen, body));
  var _iterator__ex2g4s = listOf_0(['pointerup', 'pointerleave', 'pointercancel']).g();
  while (_iterator__ex2g4s.h()) {
    var end = _iterator__ex2g4s.i();
    var tmp_3 = find('gear');
    tmp_3.addEventListener(end, staff$lambda_0(hold));
  }
  var tmp_4 = find('gear');
  tmp_4.addEventListener('click', staff$lambda_1(body, key, book, event, lock, screen));
  var tmp_5 = find('ask-form');
  tmp_5.addEventListener('submit', staff$lambda_2(key, book, event, lock, screen, body));
  staff$click('ask-back', staff$lambda_3(body));
  event.addEventListener('input', staff$lambda_4(book, event));
  event.addEventListener('change', staff$lambda_5(event, book));
  lock.addEventListener('input', staff$lambda_6(book, lock));
  var _iterator__ex2g4s_0 = plus(listOf(null), get_entries_3()).g();
  while (_iterator__ex2g4s_0.h()) {
    var shirt = _iterator__ex2g4s_0.i();
    var tmp_6 = document.createElement('button');
    var b = tmp_6 instanceof HTMLElement ? tmp_6 : THROW_CCE();
    var tmp1_safe_receiver = shirt == null ? null : shirt.u1_1;
    var tmp_7;
    if (tmp1_safe_receiver == null) {
      tmp_7 = null;
    } else {
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp_7 = tmp1_safe_receiver.toLowerCase();
    }
    var tmp2_elvis_lhs = tmp_7;
    b.setAttribute('aria-label', tmp2_elvis_lhs == null ? 'any color' : tmp2_elvis_lhs);
    // Inline function 'kotlin.text.orEmpty' call
    var tmp0_elvis_lhs = shirt == null ? null : shirt.u1_1;
    var tmp$ret$2 = tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
    b.setAttribute('data-shirt', tmp$ret$2);
    if (shirt == null) {
      b.textContent = 'Any';
    } else {
      b.style.background = shirt.re_1;
    }
    b.addEventListener('click', staff$lambda_7(book, shirt));
    find('staff-shirts').appendChild(b);
  }
  staff$click('staff-close', staff$close$ref(game, body));
  staff$click('staff-full', full$ref());
  var tmp_8 = window;
  tmp_8.addEventListener('keydown', staff$lambda_8(body, game));
  staff$click('staff-table', staff$lambda_9(book));
  staff$click('staff-clear', staff$lambda_10(book, screen));
  staff$click('staff-crowd', staff$lambda_11(book, body));
  staff$click('crowd-save', staff$lambda_12(book));
  staff$click('crowd-close', staff$close$ref(game, body));
}
function save_0(name, text) {
  // Inline function 'kotlin.js.asDynamic' call
  var a = document.createElement('a');
  a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(text);
  a.download = name;
  a.click();
}
function staff$click$lambda($then) {
  return function (it) {
    $then();
    return Unit_instance;
  };
}
function staff$click(id, then) {
  var tmp = find(id);
  return tmp.addEventListener('click', staff$click$lambda(then));
}
function staff$open(body, page) {
  var tmp;
  if (page == null) {
    body.removeAttribute('data-page');
    tmp = Unit_instance;
  } else {
    body.setAttribute('data-page', page);
    tmp = Unit_instance;
  }
  return tmp;
}
function staff$shirts($book) {
  // Inline function 'kotlin.collections.forEach' call
  var progression = until(0, find('staff-shirts').children.length);
  var inductionVariable = progression.ra_1;
  var last = progression.sa_1;
  if (inductionVariable <= last)
    do {
      var element = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var i = element;
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$2 = find('staff-shirts').children;
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = find('staff-shirts').children[i].getAttribute('data-shirt');
      var tmp0_safe_receiver = $book.wn();
      // Inline function 'kotlin.text.orEmpty' call
      var tmp0_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.u1_1;
      var tmp$ret$4 = tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
      tmp$ret$2[i].classList.toggle('on', tmp == tmp$ret$4);
    }
     while (!(element === last));
  return Unit_instance;
}
function staff$count($screen, $book) {
  $screen.ls('staff-count', 'Today: ' + $book.wm().l() + '. In all: ' + $book.l() + '. The rounds stay in this browser.');
  var tmp = find('staff-crowd');
  (tmp instanceof HTMLButtonElement ? tmp : THROW_CCE()).disabled = $book.wm().j();
}
function staff$panel(event, $book, lock, $screen, body) {
  event.value = $book.un();
  lock.value = $book.yn();
  staff$count($screen, $book);
  staff$shirts($book);
  staff$open(body, 'staff');
}
function staff$knock(key, $book, event, lock, $screen, body) {
  key.value = '';
  // Inline function 'kotlin.text.isEmpty' call
  var this_0 = $book.yn();
  if (charSequenceLength(this_0) === 0) {
    staff$panel(event, $book, lock, $screen, body);
  } else {
    staff$open(body, 'ask');
  }
}
function staff$knock$ref($key, $book, $event, $lock, $screen, $body) {
  return constructCallableReference(function () {
    staff$knock($key, $book, $event, $lock, $screen, $body);
    return Unit_instance;
  }, 0, 0, 7, 'knock', [$key, $book, $event, $lock, $screen, $body]);
}
function staff$lambda($hold, $key, $book, $event, $lock, $screen, $body) {
  return function (it) {
    var tmp = window;
    $hold._v = tmp.setTimeout(staff$knock$ref($key, $book, $event, $lock, $screen, $body), 1000);
    return Unit_instance;
  };
}
function staff$lambda_0($hold) {
  return function (it) {
    window.clearTimeout($hold._v);
    return Unit_instance;
  };
}
function staff$lambda$lambda() {
  find('hint').classList.remove('on');
  return Unit_instance;
}
function staff$lambda_1($body, $key, $book, $event, $lock, $screen) {
  return function (it) {
    var tmp;
    if ((it instanceof MouseEvent ? it : THROW_CCE()).detail === 0) {
      staff$knock($key, $book, $event, $lock, $screen, $body);
      tmp = Unit_instance;
    } else {
      if (!$body.hasAttribute('data-page')) {
        find('hint').classList.add('on');
        var tmp_0 = window;
        tmp_0.setTimeout(staff$lambda$lambda, 1600);
        tmp = Unit_instance;
      }
    }
    return Unit_instance;
  };
}
function staff$lambda_2($key, $book, $event, $lock, $screen, $body) {
  return function (it) {
    it.preventDefault();
    var tmp;
    // Inline function 'kotlin.text.trim' call
    var this_0 = $key.value;
    if (toString_1(trim(isCharSequence(this_0) ? this_0 : THROW_CCE())) === $book.yn()) {
      staff$panel($event, $book, $lock, $screen, $body);
      tmp = Unit_instance;
    } else {
      $key.value = '';
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function staff$lambda_3($body) {
  return function () {
    staff$open($body, null);
    return Unit_instance;
  };
}
function staff$lambda_4($book, $event) {
  return function (it) {
    $book.sn($event.value);
    return Unit_instance;
  };
}
function staff$lambda_5($event, $book) {
  return function (it) {
    $event.value = $book.un();
    return Unit_instance;
  };
}
function staff$lambda_6($book, $lock) {
  return function (it) {
    $book.xn($lock.value);
    return Unit_instance;
  };
}
function staff$lambda_7($book, $shirt) {
  return function (it) {
    $book.vn($shirt);
    staff$shirts($book);
    return Unit_instance;
  };
}
function staff$close($game, body) {
  staff$open(body, null);
  $game.to();
}
function staff$close$ref($game, $body) {
  return constructCallableReference(function () {
    staff$close($game, $body);
    return Unit_instance;
  }, 0, 0, 8, 'close', [$game, $body]);
}
function staff$lambda_8($body, $game) {
  return function (it) {
    var tmp;
    if ((it instanceof KeyboardEvent ? it : THROW_CCE()).code === 'Escape') {
      var tmp_0;
      switch ($body.getAttribute('data-page')) {
        case 'ask':
          staff$open($body, null);
          tmp_0 = Unit_instance;
          break;
        case 'staff':
        case 'crowd':
          staff$close($game, $body);
          tmp_0 = Unit_instance;
          break;
      }
      tmp = tmp_0;
    }
    return Unit_instance;
  };
}
function staff$lambda_9($book) {
  return function () {
    save_0('nobody-blink-' + Companion_instance_15.pn() + '.csv', $book.eo());
    return Unit_instance;
  };
}
function staff$lambda_10($book, $screen) {
  return function () {
    var tmp;
    if (window.confirm('Delete all ' + $book.l() + ' rounds on this machine?')) {
      $book.v2();
      staff$count($screen, $book);
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function staff$picture($book) {
  return crowd($book.bo(), $book.un(), 1920.0, 1080.0);
}
function staff$lambda_11($book, $body) {
  return function () {
    var tmp = find('crowd-view');
    var c = tmp instanceof HTMLCanvasElement ? tmp : THROW_CCE();
    c.width = 1920;
    c.height = 1080;
    pen(c).drawImage(staff$picture($book), 0.0, 0.0);
    staff$open($body, 'crowd');
    return Unit_instance;
  };
}
function staff$lambda_12($book) {
  return function () {
    keep(staff$picture($book), 'everybody-' + Companion_instance_15.pn() + '.png', '');
    return Unit_instance;
  };
}
function get_ROOMS() {
  _init_properties_Stage_kt__8urlv8();
  return ROOMS;
}
var ROOMS;
function get_HANDS_UP() {
  _init_properties_Stage_kt__8urlv8();
  return HANDS_UP;
}
var HANDS_UP;
function Place(guest, x, y, scale, lift, key) {
  key = key === VOID ? 0 : key;
  this.fo_1 = guest;
  this.go_1 = x;
  this.ho_1 = y;
  this.io_1 = scale;
  this.jo_1 = lift;
  this.ko_1 = key;
}
function Frame(floor, ceiling) {
  this.av_1 = floor;
  this.bv_1 = ceiling;
}
function frame(width, height, print, title) {
  title = title === VOID ? false : title;
  _init_properties_Stage_kt__8urlv8();
  return print ? new Frame(0.93, 0.05) : title && width > height ? new Frame(0.83, 0.23) : title ? new Frame(0.82, 0.33) : width > height ? new Frame(0.8, 0.115) : new Frame(0.79, 0.18);
}
function arrange(group, width, height, print) {
  print = print === VOID ? null : print;
  _init_properties_Stage_kt__8urlv8();
  var guests = group.lc_1;
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = get_indices_1(guests);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var inductionVariable = tmp0.ra_1;
  var last = tmp0.sa_1;
  if (inductionVariable <= last)
    do {
      var element = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var it = element;
      if (guests.k(it).bd_1 == null) {
        destination.f(element);
      }
    }
     while (!(element === last));
  // Inline function 'kotlin.collections.sortedBy' call
  // Inline function 'kotlin.comparisons.compareBy' call
  var tmp = arrange$lambda(guests);
  var tmp$ret$4 = new sam$kotlin_Comparator$0_8(tmp);
  var byHeight = sortedWith(destination, tmp$ret$4);
  // Inline function 'kotlin.collections.filter' call
  var tmp0_0 = get_indices_1(guests);
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var inductionVariable_0 = tmp0_0.ra_1;
  var last_0 = tmp0_0.sa_1;
  if (inductionVariable_0 <= last_0)
    do {
      var element_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var it_0 = element_0;
      if (!(guests.k(it_0).bd_1 == null)) {
        destination_0.f(element_0);
      }
    }
     while (!(element_0 === last_0));
  // Inline function 'kotlin.collections.associateBy' call
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(destination_0, 10)), 16);
  // Inline function 'kotlin.collections.associateByTo' call
  var destination_1 = LinkedHashMap_init_$Create$_0(capacity);
  var _iterator__ex2g4s = destination_0.g();
  while (_iterator__ex2g4s.h()) {
    var element_1 = _iterator__ex2g4s.i();
    var tmp$ret$10 = guests.k(element_1).bd_1;
    destination_1.b4(tmp$ret$10, element_1);
  }
  var hidden = destination_1;
  var frame_0 = frame(width, height, !(print == null), guests.l() === 2);
  var room = height * (frame_0.av_1 - frame_0.bv_1);
  var tmp_0;
  if (guests.l() === 2) {
    tmp_0 = 1;
  } else {
    // Inline function 'kotlin.comparisons.minOf' call
    var b = byHeight.l();
    tmp_0 = Math.min(4, b);
  }
  // Inline function 'kotlin.collections.map' call
  var this_0 = numberRangeToNumber(1, tmp_0);
  // Inline function 'kotlin.collections.mapTo' call
  var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable_1 = this_0.ra_1;
  var last_1 = this_0.sa_1;
  if (inductionVariable_1 <= last_1)
    do {
      var item = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      var rows = item;
      // Inline function 'kotlin.collections.List' call
      // Inline function 'kotlin.collections.MutableList' call
      var list = ArrayList_init_$Create$_0(rows);
      // Inline function 'kotlin.repeat' call
      var inductionVariable_2 = 0;
      if (inductionVariable_2 < rows)
        do {
          var index = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          var tmp$ret$19 = byHeight.n1(imul_0(byHeight.l(), index) / rows | 0, imul_0(byHeight.l(), index + 1 | 0) / rows | 0);
          list.f(tmp$ret$19);
        }
         while (inductionVariable_2 < rows);
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(list, 10));
      var _iterator__ex2g4s_0 = list.g();
      while (_iterator__ex2g4s_0.h()) {
        var item_0 = _iterator__ex2g4s_0.i();
        var row = ArrayDeque_init_$Create$();
        var iterator = reversed(item_0).g();
        var index_0 = 0;
        while (iterator.h()) {
          var k = index_0;
          index_0 = index_0 + 1 | 0;
          var g = iterator.i();
          if ((k % 2 | 0) === 0) {
            row.s8(g);
          } else {
            row.r8(g);
          }
        }
        var tmp$ret$22 = toList(row);
        destination_3.f(tmp$ret$22);
      }
      var tmp$ret$14 = new arrange$Plan(group, width, room, height, print, guests, hidden, destination_3);
      destination_2.f(tmp$ret$14);
    }
     while (!(item === last_1));
  var tmp$ret$23;
  $l$block: {
    // Inline function 'kotlin.collections.maxBy' call
    var iterator_0 = destination_2.g();
    if (!iterator_0.h())
      throw NoSuchElementException_init_$Create$();
    var maxElem = iterator_0.i();
    if (!iterator_0.h()) {
      tmp$ret$23 = maxElem;
      break $l$block;
    }
    var maxValue = maxElem.ev_1;
    do {
      var e = iterator_0.i();
      var v = e.ev_1;
      if (compareTo(maxValue, v) < 0) {
        maxElem = e;
        maxValue = v;
      }
    }
     while (iterator_0.h());
    tmp$ret$23 = maxElem;
  }
  var plan = tmp$ret$23;
  var scale = plan.ev_1;
  // Inline function 'kotlin.collections.mutableListOf' call
  var places = ArrayList_init_$Create$();
  var inductionVariable_3 = plan.cv_1.l() - 1 | 0;
  if (0 <= inductionVariable_3)
    do {
      var r = inductionVariable_3;
      inductionVariable_3 = inductionVariable_3 + -1 | 0;
      var line = plan.cv_1.k(r);
      var tmp_1 = width / 2;
      // Inline function 'kotlin.collections.sumOf' call
      var sum = 0;
      var _iterator__ex2g4s_1 = line.g();
      while (_iterator__ex2g4s_1.h()) {
        var element_2 = _iterator__ex2g4s_1.i();
        var tmp_2 = sum;
        sum = tmp_2 + arrange$wide(guests, element_2);
      }
      var x = tmp_1 - sum * scale / 2 + (plan.cv_1.l() > 1 ? ((r % 2 | 0) === 0 ? -26 : 26) * scale : 0.0);
      var y = height * frame_0.av_1 - r * plan.fv_1 * scale;
      var _iterator__ex2g4s_2 = line.g();
      while (_iterator__ex2g4s_2.h()) {
        var g_0 = _iterator__ex2g4s_2.i();
        var at = x + arrange$wide(guests, g_0) * scale / 2;
        var tmp0_safe_receiver = hidden.s1(g_0);
        if (tmp0_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          // Inline function 'kotlin.collections.plusAssign' call
          var element_3 = new Place(tmp0_safe_receiver, at + 8 * scale, y - 14 * scale, scale, arrange$lift(guests, group, tmp0_safe_receiver));
          places.f(element_3);
        }
        // Inline function 'kotlin.collections.plusAssign' call
        var element_4 = new Place(g_0, at, y, scale, arrange$lift(guests, group, g_0));
        places.f(element_4);
        x = x + arrange$wide(guests, g_0) * scale;
      }
    }
     while (0 <= inductionVariable_3);
  // Inline function 'kotlin.collections.sortedBy' call
  // Inline function 'kotlin.comparisons.compareBy' call
  var tmp_3 = arrange$lambda_0;
  var tmp$ret$34 = new sam$kotlin_Comparator$0_8(tmp_3);
  // Inline function 'kotlin.collections.map' call
  var this_1 = sortedWith(places, tmp$ret$34);
  // Inline function 'kotlin.collections.mapTo' call
  var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s_3 = this_1.g();
  while (_iterator__ex2g4s_3.h()) {
    var item_1 = _iterator__ex2g4s_3.i();
    var tmp$ret$37 = item_1.fo_1;
    destination_4.f(tmp$ret$37);
  }
  var order = destination_4;
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_5 = ArrayList_init_$Create$_0(collectionSizeOrDefault(places, 10));
  var _iterator__ex2g4s_4 = places.g();
  while (_iterator__ex2g4s_4.h()) {
    var item_2 = _iterator__ex2g4s_4.i();
    var tmp$ret$40 = new Place(item_2.fo_1, item_2.go_1, item_2.ho_1, item_2.io_1, item_2.jo_1, order.s(item_2.fo_1) + 1 | 0);
    destination_5.f(tmp$ret$40);
  }
  return destination_5;
}
function wall(n, hall) {
  _init_properties_Stage_kt__8urlv8();
  return hall ? '#2b2452' : get_ROOMS().k(n % get_ROOMS().l() | 0).i9_1;
}
function hall(_this__u8e3s4, w, h, floor) {
  _init_properties_Stage_kt__8urlv8();
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = '#2b2452';
  _this__u8e3s4.beginPath();
  _this__u8e3s4.rect(0.0, 0.0, w, h);
  _this__u8e3s4.fill();
  // Inline function 'kotlin.math.min' call
  var m = Math.min(w, h);
  var iterator = listOf_0(['rgba(143,134,242,.34)', 'rgba(255,210,63,.24)', 'rgba(92,201,178,.3)', 'rgba(255,143,181,.26)']).g();
  var index = 0;
  while (iterator.h()) {
    var k = index;
    index = index + 1 | 0;
    var color = iterator.i();
    // Inline function 'blink.web.fill' call
    _this__u8e3s4.fillStyle = color;
    _this__u8e3s4.beginPath();
    var from = w / 2 + (k - 1.5) * m * 0.62;
    var to = w / 2 - (k - 1.5) * m * 0.34;
    corners(_this__u8e3s4, new Float64Array([from - m * 0.03, -4.0, from + m * 0.03, -4.0, to + m * 0.3, h * floor, to - m * 0.3, h * floor]));
    _this__u8e3s4.fill();
  }
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = '#463b80';
  _this__u8e3s4.beginPath();
  _this__u8e3s4.rect(0.0, h * (floor - 0.02), w, h);
  _this__u8e3s4.fill();
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = '#8f86f2';
  _this__u8e3s4.beginPath();
  _this__u8e3s4.rect(0.0, h * (floor - 0.02), w, h * 0.012);
  _this__u8e3s4.fill();
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = 'rgba(255,255,255,.3)';
  _this__u8e3s4.beginPath();
  var tmp = w / 2;
  var tmp_0 = h * (floor + 0.012);
  var tmp0 = w * 0.44;
  // Inline function 'kotlin.math.min' call
  var b = m * 0.95;
  var tmp$ret$11 = Math.min(tmp0, b);
  _this__u8e3s4.ellipse(tmp, tmp_0, tmp$ret$11, h * 0.075, 0.0, 0.0, 2 * 3.141592653589793);
  _this__u8e3s4.fill();
  var rng = new Rng(5);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 46)
    do {
      var index_0 = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp2 = rng.ae() * w;
      var tmp4 = rng.ae() * h * floor;
      // Inline function 'blink.web.at' call
      var scale = m / 720;
      _this__u8e3s4.save();
      _this__u8e3s4.translate(tmp2, tmp4);
      if (!(scale === 1.0)) {
        _this__u8e3s4.scale(scale, scale);
      }
      _this__u8e3s4.rotate(rng.ae() * 6);
      // Inline function 'blink.web.fill' call
      _this__u8e3s4.fillStyle = rng.id(listOf_0(['#ffd23f', '#ff8fb5', '#5cc9b2', '#8f86f2', '#fffdf6']));
      _this__u8e3s4.beginPath();
      _this__u8e3s4.rect(-7.0, -4.0, 14.0, 8.0);
      _this__u8e3s4.fill();
      _this__u8e3s4.restore();
    }
     while (inductionVariable < 46);
}
function trophy(_this__u8e3s4, group, places, faces, t) {
  _init_properties_Stage_kt__8urlv8();
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(places, 10));
  var _iterator__ex2g4s = places.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp0 = faces.k(item.fo_1).fe(Dial_ARM_L_getInstance());
    // Inline function 'kotlin.math.min' call
    var b = faces.k(item.fo_1).fe(Dial_ARM_R_getInstance());
    var tmp$ret$2 = Math.min(tmp0, b);
    destination.f(tmp$ret$2);
  }
  var up = average(destination);
  var s = places.k(0).io_1;
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(places, 10));
  var _iterator__ex2g4s_0 = places.g();
  while (_iterator__ex2g4s_0.h()) {
    var item_0 = _iterator__ex2g4s_0.i();
    var tmp$ret$6 = item_0.go_1;
    destination_0.f(tmp$ret$6);
  }
  var x = average(destination_0);
  // Inline function 'kotlin.collections.minOf' call
  var iterator = places.g();
  if (!iterator.h())
    throw NoSuchElementException_init_$Create$();
  var p = iterator.i();
  var _destruct__k2r9zo = spot_0(group, p, faces.k(p.fo_1));
  var y = _destruct__k2r9zo.c9();
  var r = _destruct__k2r9zo.yb();
  var minValue = y - r;
  while (iterator.h()) {
    var p_0 = iterator.i();
    var _destruct__k2r9zo_0 = spot_0(group, p_0, faces.k(p_0.fo_1));
    var y_0 = _destruct__k2r9zo_0.c9();
    var r_0 = _destruct__k2r9zo_0.yb();
    var v = y_0 - r_0;
    // Inline function 'kotlin.comparisons.minOf' call
    var a = minValue;
    minValue = Math.min(a, v);
  }
  var head = minValue;
  var tmp = (1 - up) * 0.28;
  // Inline function 'kotlin.math.sin' call
  var x_0 = t * 5;
  var tilt = tmp * Math.sin(x_0);
  var tmp4 = head + 95 * s - up * 128 * s;
  // Inline function 'blink.web.at' call
  var scale = s * 1.25;
  _this__u8e3s4.save();
  _this__u8e3s4.translate(x, tmp4);
  if (!(scale === 1.0)) {
    _this__u8e3s4.scale(scale, scale);
  }
  _this__u8e3s4.rotate(tilt);
  var _iterator__ex2g4s_1 = listOf_0([-1, 1]).g();
  while (_iterator__ex2g4s_1.h()) {
    var side = _iterator__ex2g4s_1.i();
    var _iterator__ex2g4s_2 = listOf_0([to('#211a38', 21.0), to('#ffd23f', 11.0)]).g();
    while (_iterator__ex2g4s_2.h()) {
      var _destruct__k2r9zo_1 = _iterator__ex2g4s_2.i();
      var color = _destruct__k2r9zo_1.b9();
      var wide = _destruct__k2r9zo_1.c9();
      // Inline function 'blink.web.line' call
      _this__u8e3s4.strokeStyle = color;
      _this__u8e3s4.lineWidth = wide;
      _this__u8e3s4.beginPath();
      _this__u8e3s4.moveTo(side * 40.0, -48.0);
      _this__u8e3s4.bezierCurveTo(side * 84.0, -56.0, side * 78.0, 6.0, side * 30.0, 6.0);
      _this__u8e3s4.stroke();
    }
  }
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  corners(_this__u8e3s4, new Float64Array([-10.0, 26.0, 10.0, 26.0, 16.0, 56.0, -16.0, 56.0]));
  _this__u8e3s4.fillStyle = '#eda821';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.5;
  _this__u8e3s4.stroke();
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  box(_this__u8e3s4, -36.0, 54.0, 72.0, 24.0, 6.0);
  _this__u8e3s4.fillStyle = '#3a3159';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.5;
  _this__u8e3s4.stroke();
  // Inline function 'blink.web.inked' call
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-50.0, -64.0);
  _this__u8e3s4.lineTo(50.0, -64.0);
  _this__u8e3s4.bezierCurveTo(50.0, 6.0, 26.0, 32.0, 0.0, 32.0);
  _this__u8e3s4.bezierCurveTo(-26.0, 32.0, -50.0, 6.0, -50.0, -64.0);
  _this__u8e3s4.closePath();
  _this__u8e3s4.fillStyle = '#ffd23f';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 5.5;
  _this__u8e3s4.stroke();
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = '#fff1b0';
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-34.0, -52.0);
  _this__u8e3s4.lineTo(-20.0, -52.0);
  _this__u8e3s4.bezierCurveTo(-20.0, -14.0, -14.0, 6.0, -8.0, 16.0);
  _this__u8e3s4.bezierCurveTo(-28.0, 4.0, -34.0, -22.0, -34.0, -52.0);
  _this__u8e3s4.fill();
  var _iterator__ex2g4s_3 = listOf_0([-1, 1]).g();
  while (_iterator__ex2g4s_3.h()) {
    var side_0 = _iterator__ex2g4s_3.i();
    // Inline function 'blink.web.fill' call
    _this__u8e3s4.fillStyle = '#211a38';
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, side_0 * 13.0, -30.0, 4.5);
    _this__u8e3s4.fill();
  }
  // Inline function 'blink.web.line' call
  _this__u8e3s4.strokeStyle = '#211a38';
  _this__u8e3s4.lineWidth = 4.5;
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-12.0, -14.0);
  _this__u8e3s4.quadraticCurveTo(0.0, -4.0, 12.0, -14.0);
  _this__u8e3s4.stroke();
  _this__u8e3s4.restore();
}
function room_0(_this__u8e3s4, n, w, h, floor, hall_0) {
  floor = floor === VOID ? 0.93 : floor;
  hall_0 = hall_0 === VOID ? false : hall_0;
  _init_properties_Stage_kt__8urlv8();
  if (hall_0)
    return hall(_this__u8e3s4, w, h, floor);
  var _destruct__k2r9zo = get_ROOMS().k(n % get_ROOMS().l() | 0);
  var light = _destruct__k2r9zo.b9();
  var deep = _destruct__k2r9zo.c9();
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = deep;
  _this__u8e3s4.beginPath();
  _this__u8e3s4.rect(0.0, 0.0, w, h);
  _this__u8e3s4.fill();
  // Inline function 'kotlin.math.min' call
  var m = Math.min(w, h);
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = light;
  _this__u8e3s4.beginPath();
  var tmp = w / 2;
  var tmp0 = w * 0.46;
  // Inline function 'kotlin.math.min' call
  var b = m * 0.95;
  var left = tmp - Math.min(tmp0, b);
  var right = w - left;
  _this__u8e3s4.moveTo(left, 0.0);
  _this__u8e3s4.lineTo(right, 0.0);
  _this__u8e3s4.lineTo(right, h * 0.62);
  _this__u8e3s4.bezierCurveTo(right, h * 0.8, right + m * 0.1, h * 0.9, right + m * 0.22, h);
  _this__u8e3s4.lineTo(left - m * 0.22, h);
  _this__u8e3s4.bezierCurveTo(left - m * 0.1, h * 0.9, left, h * 0.8, left, h * 0.62);
  _this__u8e3s4.closePath();
  _this__u8e3s4.fill();
  // Inline function 'blink.web.fill' call
  _this__u8e3s4.fillStyle = 'rgba(255,255,255,.4)';
  _this__u8e3s4.beginPath();
  var tmp_0 = w / 2;
  var tmp_1 = h * floor;
  var tmp0_0 = w * 0.44;
  // Inline function 'kotlin.math.min' call
  var b_0 = m * 0.95;
  var tmp$ret$8 = Math.min(tmp0_0, b_0);
  _this__u8e3s4.ellipse(tmp_0, tmp_1, tmp$ret$8, h * 0.11, 0.0, 0.0, 2 * 3.141592653589793);
  _this__u8e3s4.fill();
  var _iterator__ex2g4s = listOf_0([-1, 1]).g();
  while (_iterator__ex2g4s.h()) {
    var side = _iterator__ex2g4s.i();
    var tmp_2 = w / 2;
    var tmp0_1 = w * 0.5;
    // Inline function 'kotlin.math.min' call
    var b_1 = m * 1.02;
    var tmp2 = tmp_2 + side * Math.min(tmp0_1, b_1);
    var tmp4 = h * 0.05;
    // Inline function 'blink.web.at' call
    var scale = m / 720;
    _this__u8e3s4.save();
    _this__u8e3s4.translate(tmp2, tmp4);
    if (!(scale === 1.0)) {
      _this__u8e3s4.scale(scale, scale);
    }
    // Inline function 'blink.web.line' call
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = 7.0;
    _this__u8e3s4.beginPath();
    _this__u8e3s4.moveTo(0.0, 0.0);
    _this__u8e3s4.lineTo(side * 30.0, 700.0);
    _this__u8e3s4.stroke();
    _this__u8e3s4.save();
    _this__u8e3s4.rotate(side * 0.35);
    // Inline function 'blink.web.inked' call
    _this__u8e3s4.beginPath();
    corners(_this__u8e3s4, new Float64Array([-62.0, -30.0, 62.0, -30.0, 90.0, 70.0, -90.0, 70.0]));
    _this__u8e3s4.fillStyle = '#3a3159';
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = 5.0;
    _this__u8e3s4.stroke();
    // Inline function 'blink.web.inked' call
    _this__u8e3s4.beginPath();
    box(_this__u8e3s4, -94.0, 62.0, 188.0, 22.0, 8.0);
    _this__u8e3s4.fillStyle = '#fffbe8';
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#211a38';
    _this__u8e3s4.lineWidth = 5.0;
    _this__u8e3s4.stroke();
    _this__u8e3s4.restore();
    _this__u8e3s4.restore();
  }
}
function studio(_this__u8e3s4, n, w, h, hall) {
  hall = hall === VOID ? false : hall;
  _init_properties_Stage_kt__8urlv8();
  return room_0(_this__u8e3s4, n, w, h, frame(w, h, false).av_1 + 0.015, hall);
}
function bombPlace(group, shot, width, height, places) {
  _init_properties_Stage_kt__8urlv8();
  var scale = first(places).io_1 * 1.15;
  var look_0 = look(group.nc_1);
  var tmp = width / 2;
  var tmp_0 = shot.rj();
  var tmp0 = width / 2 - look_0.nd_1 * scale * 0.8;
  // Inline function 'kotlin.comparisons.minOf' call
  var b = height * 0.75;
  var x = tmp + tmp_0 * Math.min(tmp0, b);
  return new Place(group.lc_1.l(), x, height + look_0.ld_1 * scale * 1.1, scale, look_0.ld_1 * 0.75 + height * 0.2 / scale);
}
function bomber(_this__u8e3s4, group, shot, width, height, places, dark) {
  dark = dark === VOID ? false : dark;
  _init_properties_Stage_kt__8urlv8();
  if (shot.tf_1 === 0)
    return Unit_instance;
  var p = bombPlace(group, shot, width, height, places);
  var tmp2 = p.go_1;
  var tmp4 = p.ho_1;
  // Inline function 'blink.web.at' call
  var scale = p.io_1;
  _this__u8e3s4.save();
  _this__u8e3s4.translate(tmp2, tmp4);
  if (!(scale === 1.0)) {
    _this__u8e3s4.scale(scale, scale);
  }
  figure(_this__u8e3s4, look(group.nc_1).yd(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, 0), bombFace(shot), Habit_HOP_getInstance(), p.jo_1, dark);
  _this__u8e3s4.restore();
}
function group(_this__u8e3s4, group, places, faces, dark, still, numbers) {
  dark = dark === VOID ? false : dark;
  still = still === VOID ? false : still;
  numbers = numbers === VOID ? true : numbers;
  _init_properties_Stage_kt__8urlv8();
  // Inline function 'kotlin.collections.mutableListOf' call
  var shirts = ArrayList_init_$Create$();
  var _iterator__ex2g4s = group.lc_1.g();
  while (_iterator__ex2g4s.h()) {
    var g = _iterator__ex2g4s.i();
    var tmp = number(g.yc_1);
    var tmp0 = generateSequence_0(tmp, group$lambda);
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.sequences.first' call
      var _iterator__ex2g4s_0 = tmp0.g();
      while (_iterator__ex2g4s_0.h()) {
        var element = _iterator__ex2g4s_0.i();
        if (!shirts.r(element)) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      throw NoSuchElementException_init_$Create$_0('Sequence contains no element matching the predicate.');
    }
    // Inline function 'kotlin.collections.plusAssign' call
    var element_0 = tmp$ret$1;
    shirts.f(element_0);
  }
  var _iterator__ex2g4s_1 = places.g();
  $l$loop: while (_iterator__ex2g4s_1.h()) {
    var p = _iterator__ex2g4s_1.i();
    var g_0 = group.lc_1.k(p.fo_1);
    var look = g_0.zc_1.yd(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, numbers ? shirts.k(p.fo_1) : 0);
    if (still && faces.k(p.fo_1).fe(Dial_MOVE_getInstance()) > 0.3) {
      var _iterator__ex2g4s_2 = listOf_0([-1.0, 1.0, -0.45, 0.45]).g();
      while (_iterator__ex2g4s_2.h()) {
        var k = _iterator__ex2g4s_2.i();
        var tmp2 = p.go_1 + k * 26 * p.io_1;
        var tmp4 = p.ho_1;
        // Inline function 'blink.web.at' call
        var scale = p.io_1;
        _this__u8e3s4.save();
        _this__u8e3s4.translate(tmp2, tmp4);
        if (!(scale === 1.0)) {
          _this__u8e3s4.scale(scale, scale);
        }
        _this__u8e3s4.globalAlpha = 0.42;
        // Inline function 'kotlin.collections.copyOf' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$6 = faces.k(p.fo_1).ee_1.slice();
        // Inline function 'kotlin.also' call
        var this_0 = new Face(tmp$ret$6);
        var _index_0__fvwizt = Dial_LEAN_getInstance();
        this_0.ge(_index_0__fvwizt, this_0.fe(_index_0__fvwizt) + 0.13 * k);
        var _index_0__fvwizt_0 = Dial_ROLL_getInstance();
        this_0.ge(_index_0__fvwizt_0, this_0.fe(_index_0__fvwizt_0) + 0.2 * k);
        var face = this_0;
        figure(_this__u8e3s4, look, face, Habit_HOP_getInstance(), p.jo_1);
        _this__u8e3s4.restore();
      }
      continue $l$loop;
    }
    var tmp2_0 = p.go_1;
    var tmp4_0 = p.ho_1;
    // Inline function 'blink.web.at' call
    var scale_0 = p.io_1;
    _this__u8e3s4.save();
    _this__u8e3s4.translate(tmp2_0, tmp4_0);
    if (!(scale_0 === 1.0)) {
      _this__u8e3s4.scale(scale_0, scale_0);
    }
    figure(_this__u8e3s4, look, faces.k(p.fo_1), get_HANDS_UP().r(g_0.ad_1.wc_1) || equals(g_0.ad_1.rc_1, Habit_RUN_getInstance()) || equals(g_0.ad_1.rc_1, Habit_SPY_getInstance()) ? Habit_HOP_getInstance() : g_0.ad_1.rc_1, p.jo_1, dark);
    _this__u8e3s4.restore();
  }
}
function spot_0(group, p, face) {
  _init_properties_Stage_kt__8urlv8();
  var tmp0_safe_receiver = getOrNull_0(group.lc_1, p.fo_1);
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.zc_1;
  var look_0 = tmp1_elvis_lhs == null ? look(group.nc_1) : tmp1_elvis_lhs;
  var tall = (look_0.ld_1 - look_0.md_1 * 1.05) * (1 + face.fe(Dial_STRETCH_getInstance()));
  return new Triple(p.go_1 + face.fe(Dial_LEAN_getInstance()) * tall * p.io_1, p.ho_1 - (tall + face.fe(Dial_HOP_getInstance()) * p.jo_1) * p.io_1, look_0.md_1 * 1.22 * p.io_1);
}
function ring(_this__u8e3s4, x, y, r, part, turn, color) {
  _init_properties_Stage_kt__8urlv8();
  // Inline function 'kotlin.math.max' call
  var b = r * 0.1;
  // Inline function 'blink.web.line' call
  var width = Math.max(5.0, b);
  _this__u8e3s4.strokeStyle = color;
  _this__u8e3s4.lineWidth = width;
  _this__u8e3s4.beginPath();
  var n = numberToInt(46 * part);
  var inductionVariable = 0;
  if (inductionVariable <= n)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var a = turn + i / 40.0 * 2 * 3.141592653589793;
      // Inline function 'kotlin.math.sin' call
      var x_0 = a * 2 + turn * 3;
      var q = r * (1 + 0.05 * Math.sin(x_0) + i * 0.0022);
      // Inline function 'kotlin.math.cos' call
      var px = x + Math.cos(a) * q * 1.04;
      // Inline function 'kotlin.math.sin' call
      var py = y + Math.sin(a) * q * 0.98;
      if (i === 0) {
        _this__u8e3s4.moveTo(px, py);
      } else {
        _this__u8e3s4.lineTo(px, py);
      }
    }
     while (!(i === n));
  _this__u8e3s4.stroke();
  return Unit_instance;
}
function sam$kotlin_Comparator$0_8(function_0) {
  this.kv_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_8).c8 = function (a, b) {
  return this.kv_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_8).compare = function (a, b) {
  return this.c8(a, b);
};
protoOf(sam$kotlin_Comparator$0_8).e2 = function () {
  return this.kv_1;
};
protoOf(sam$kotlin_Comparator$0_8).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.e2(), other.e2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_8).hashCode = function () {
  return hashCode_0(this.e2());
};
function arrange$lambda($guests) {
  return function (a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = $guests.k(a).zc_1.ld_1;
    var tmp$ret$2 = $guests.k(b).zc_1.ld_1;
    return compareValues(tmp, tmp$ret$2);
  };
}
function arrange$wide(guests, g) {
  return guests.k(g).zc_1.nd_1 * 2 + 26;
}
function arrange$lift(guests, $group, g) {
  var look = guests.k(g).zc_1;
  var tmp0_safe_receiver = guests.k(g).bd_1;
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = guests.k(tmp0_safe_receiver).zc_1;
  }
  var front = tmp;
  return !(front == null) ? (front.ld_1 - look.ld_1 + look.md_1 * 1.7) * 1.05 : $group.xi().equals(Call_JUMP_getInstance()) ? 105.0 : look.ld_1 * 0.42;
}
function arrange$top(guests, $group, $print, hidden, g) {
  var tmp0 = guests.k(g).zc_1.ld_1 * ($group.xi().equals(Call_CHEESE_getInstance()) ? 1.0 : 1.1) + 58.0 + ($group.xi().equals(Call_LIFT_getInstance()) ? 112.0 : 0.0) + (!($print == null) ? arrange$lift(guests, $group, g) * $print.gg(g).fe(Dial_HOP_getInstance()) : $group.xi().equals(Call_JUMP_getInstance()) || !(guests.k(g).bd_1 == null) ? arrange$lift(guests, $group, g) : 0.0);
  var tmp0_safe_receiver = hidden.s1(g);
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = arrange$top(guests, $group, $print, hidden, tmp0_safe_receiver);
  }
  var tmp1_elvis_lhs = tmp;
  // Inline function 'kotlin.comparisons.maxOf' call
  var b = tmp1_elvis_lhs == null ? 0.0 : tmp1_elvis_lhs;
  return Math.max(tmp0, b);
}
function arrange$Plan$step$lambda(it) {
  return it - 4;
}
function arrange$Plan($group, $width, $room, $height, $print, $guests, $hidden, lines) {
  this.gv_1 = $group;
  this.hv_1 = $print;
  this.iv_1 = $guests;
  this.jv_1 = $hidden;
  this.cv_1 = lines;
  var tmp = this;
  // Inline function 'kotlin.collections.maxOf' call
  var iterator = this.cv_1.g();
  if (!iterator.h())
    throw NoSuchElementException_init_$Create$();
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = iterator.i().g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp_0 = sum;
    sum = tmp_0 + arrange$wide($guests, element);
  }
  var maxValue = sum;
  while (iterator.h()) {
    // Inline function 'kotlin.collections.sumOf' call
    var sum_0 = 0;
    var _iterator__ex2g4s_0 = iterator.i().g();
    while (_iterator__ex2g4s_0.h()) {
      var element_0 = _iterator__ex2g4s_0.i();
      var tmp_1 = sum_0;
      sum_0 = tmp_1 + arrange$wide($guests, element_0);
    }
    var v = sum_0;
    // Inline function 'kotlin.comparisons.maxOf' call
    var a = maxValue;
    maxValue = Math.max(a, v);
  }
  tmp.dv_1 = maxValue + (this.cv_1.l() > 1 ? 60 : 0) + ($group.xi().equals(Call_FREEZE_getInstance()) ? 50 : 0);
  var tmp_2 = this;
  var tmp0 = $width * 0.95 / this.dv_1;
  var tmp2 = $room / this.lv(122.0);
  // Inline function 'kotlin.comparisons.minOf' call
  var c = ($width > $height ? 1.9 * $height / 720 : 1.9 * $width / 390) * (get_giant($group) ? 1.75 : 1.0) * ($print == null ? 1.0 : 1.4);
  tmp_2.ev_1 = Math.min(tmp0, tmp2, c);
  var tmp_3 = this;
  var tmp0_0 = generateSequence_0(185.0, arrange$Plan$step$lambda);
  var tmp$ret$9;
  $l$block: {
    // Inline function 'kotlin.sequences.first' call
    var _iterator__ex2g4s_1 = tmp0_0.g();
    while (_iterator__ex2g4s_1.h()) {
      var element_1 = _iterator__ex2g4s_1.i();
      if (element_1 <= 122.0 || this.lv(element_1) * this.ev_1 <= $room) {
        tmp$ret$9 = element_1;
        break $l$block;
      }
    }
    throw NoSuchElementException_init_$Create$_0('Sequence contains no element matching the predicate.');
  }
  tmp_3.fv_1 = tmp$ret$9;
}
protoOf(arrange$Plan).lv = function (step) {
  // Inline function 'kotlin.collections.maxOf' call
  var iterator = withIndex(this.cv_1).g();
  if (!iterator.h())
    throw NoSuchElementException_init_$Create$();
  var destruct = iterator.i();
  var r = destruct.b9();
  var line = destruct.c9();
  var tmp = r * step;
  // Inline function 'kotlin.collections.maxOf' call
  var iterator_0 = line.g();
  if (!iterator_0.h())
    throw NoSuchElementException_init_$Create$();
  var p0 = iterator_0.i();
  var maxValue = arrange$top(this.iv_1, this.gv_1, this.hv_1, this.jv_1, p0);
  while (iterator_0.h()) {
    var p0_0 = iterator_0.i();
    var v = arrange$top(this.iv_1, this.gv_1, this.hv_1, this.jv_1, p0_0);
    // Inline function 'kotlin.comparisons.maxOf' call
    var a = maxValue;
    maxValue = Math.max(a, v);
  }
  var maxValue_0 = tmp + maxValue;
  while (iterator.h()) {
    var destruct_0 = iterator.i();
    var r_0 = destruct_0.b9();
    var line_0 = destruct_0.c9();
    var tmp_0 = r_0 * step;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_1 = line_0.g();
    if (!iterator_1.h())
      throw NoSuchElementException_init_$Create$();
    var p0_1 = iterator_1.i();
    var maxValue_1 = arrange$top(this.iv_1, this.gv_1, this.hv_1, this.jv_1, p0_1);
    while (iterator_1.h()) {
      var p0_2 = iterator_1.i();
      var v_0 = arrange$top(this.iv_1, this.gv_1, this.hv_1, this.jv_1, p0_2);
      // Inline function 'kotlin.comparisons.maxOf' call
      var a_0 = maxValue_1;
      maxValue_1 = Math.max(a_0, v_0);
    }
    var v_1 = tmp_0 + maxValue_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var a_1 = maxValue_0;
    maxValue_0 = Math.max(a_1, v_1);
  }
  return maxValue_0;
};
function arrange$lambda_0(a, b) {
  _init_properties_Stage_kt__8urlv8();
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = a.go_1;
  var tmp$ret$2 = b.go_1;
  return compareValues(tmp, tmp$ret$2);
}
function group$lambda(it) {
  _init_properties_Stage_kt__8urlv8();
  return (it % 99 | 0) + 1 | 0;
}
var properties_initialized_Stage_kt_rn3lym;
function _init_properties_Stage_kt__8urlv8() {
  if (!properties_initialized_Stage_kt_rn3lym) {
    properties_initialized_Stage_kt_rn3lym = true;
    ROOMS = listOf_0([to('#ffd9a0', '#ff9f6b'), to('#bfe8df', '#5cc9b2'), to('#ffe39a', '#f7bd3a'), to('#d9d3ff', '#9d93f5'), to('#ffd0df', '#ff8fb5'), to('#c4e4fb', '#62b9f5')]);
    HANDS_UP = setOf_0([Call_JUMP_getInstance(), Call_SILLY_getInstance(), Call_FREEZE_getInstance(), Call_LIFT_getInstance()]);
  }
}
function Store() {
  Store_instance = this;
  this.in_1 = HashMap_init_$Create$();
}
protoOf(Store).kn = function (key) {
  var tmp0_elvis_lhs = this.in_1.s1(key);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    var tmp_0;
    try {
      tmp_0 = window.localStorage.getItem(key);
    } catch ($p) {
      var tmp_1;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_1 = null;
      } else {
        throw $p;
      }
      tmp_0 = tmp_1;
    }
    tmp = tmp_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(Store).tn = function (key, value) {
  this.jn(key, value);
};
protoOf(Store).jn = function (key, value) {
  var tmp;
  try {
    this.in_1.c4(key);
    if (value == null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, value);
    }
    tmp = true;
  } catch ($p) {
    var tmp_0;
    if ($p instanceof Error) {
      var _unused_var__etf5q3 = $p;
      if (!(value == null)) {
        // Inline function 'kotlin.collections.set' call
        this.in_1.b4(key, value);
      }
      tmp_0 = false;
    } else {
      throw $p;
    }
    tmp = tmp_0;
  }
  return tmp;
};
var Store_instance;
function Store_getInstance() {
  if (Store_instance == null)
    new Store();
  return Store_instance;
}
//region block: post-declaration
protoOf(InternalHashMap).l5 = containsAllEntries;
//endregion
//region block: init
Companion_instance_0 = new Companion_0();
DoubleCompanionObject_instance = new DoubleCompanionObject();
Unit_instance = new Unit();
_stableSortingIsSupported = null;
Companion_instance_3 = new Companion_3();
Companion_instance_5 = new Companion_5();
Companion_instance_6 = new Companion_6();
Companion_instance_7 = new Companion_7();
EmptyIterator_instance = new EmptyIterator();
EmptySequence_instance = new EmptySequence();
Companion_instance_11 = new Companion_11();
State_instance = new State();
UNINITIALIZED_VALUE_instance = new UNINITIALIZED_VALUE();
Companion_instance_14 = new Companion_14();
Bomber_instance = new Bomber();
Text41_instance = new Text41();
Companion_instance_15 = new Companion_15();
Companion_instance_16 = new Companion_16();
Companion_instance_17 = new Companion_17();
//endregion
mainWrapper();

//# sourceMappingURL=nobody-blink-web.mjs.map
