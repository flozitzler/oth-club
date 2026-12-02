// swift-tools-version: 5.9

// WARNING:
// This is an Xcode / Swift Playgrounds app package. Open it in Xcode and press Run.

import PackageDescription
import AppleProductTypes

let package = Package(
    name: "OTH Club",
    platforms: [
        .iOS("17.0")
    ],
    products: [
        .iOSApplication(
            name: "OTH Club",
            targets: ["AppModule"],
            bundleIdentifier: "io.github.flozitzler.othclub",
            displayVersion: "1.0",
            bundleVersion: "1",
            appIcon: .asset("AppIcon"),
            accentColor: .presetColor(.indigo),
            supportedDeviceFamilies: [
                .pad,
                .phone
            ],
            supportedInterfaceOrientations: [
                .portrait,
                .landscapeRight,
                .landscapeLeft,
                .portraitUpsideDown(.when(deviceFamilies: [.pad]))
            ]
        )
    ],
    targets: [
        .executableTarget(
            name: "AppModule",
            path: "."
        )
    ]
)
