# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# Add any project specific keep options here:

# Suppress deprecation warnings for targetElevation and other deprecated APIs
-dontwarn android.view.ViewGroup$MarginLayoutParams
-dontwarn android.view.ViewGroup$LayoutParams
-dontwarn com.google.android.material.elevation.ElevationOverlayProvider
-dontwarn com.google.android.material.shape.MaterialShapeDrawable

# Keep React Native related classes
-keep class com.facebook.react.** { *; }
-keep class com.facebook.hermes.** { *; }
-keep class com.facebook.jni.** { *; }

# Keep your app's main classes
-keep class com.dingdong.** { *; }

# Keep native methods
-keepclassmembers class * {
    native <methods>;
}

# Keep React Native bridge
-keep class com.facebook.react.bridge.** { *; }
-keep class com.facebook.react.uimanager.** { *; }
-keep class com.facebook.react.views.** { *; }

# Keep vector icons
-keep class com.oblador.vectoricons.** { *; }
