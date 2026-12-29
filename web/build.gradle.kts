plugins {
    kotlin("multiplatform")
}

kotlin {
    js {
        // One ES module that a page can load as it is, so there is no bundler.
        useEsModules()
        nodejs()
        binaries.executable()
    }
    sourceSets {
        jsMain.dependencies {
            implementation(project(":core"))
        }
    }
}

/** The page as it goes on the web: the program, the drawings and the fonts in one folder. */
tasks.register<Sync>("site") {
    from(tasks.named("jsProductionExecutableCompileSync")) { include("*.mjs") }
    from("src/jsMain/resources")
    into(layout.buildDirectory.dir("site"))
}

/** Plays the page in a real browser. Needs Node and Playwright, which are not part of this build. */
tasks.register<Exec>("booth") {
    dependsOn("site")
    commandLine("node", "check/booth.cjs")
}
