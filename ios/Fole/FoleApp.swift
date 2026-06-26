import SwiftUI
import SwiftData

@main
struct FoleApp: App {
    var body: some Scene {
        WindowGroup {
            MainTabView()
        }
        .modelContainer(for: SavedListing.self)
    }
}
