plugins {
    base
}

tasks.register("flutterAndroidDebug") {
    group = "build"
    description = "Builds the Flutter elder app debug APK."

    dependsOn(gradle.includedBuild("android").task(":app:assembleDebug"))
}
