import SwiftUI

struct MainTabView: View {
    @State private var selectedTab = 0
    
    var body: some View {
        TabView(selection: $selectedTab) {
            ExploreView()
                .tabItem {
                    Label("Explore", systemImage: "house.fill")
                }
                .tag(0)
            
            SearchView()
                .tabItem {
                    Label("Search", systemImage: "magnifyingglass")
                }
                .tag(1)
            
            MapViewScreen()
                .tabItem {
                    Label("Hartë", systemImage: "map.fill")
                }
                .tag(2)
            
            SavedView()
                .tabItem {
                    Label("Saved", systemImage: "heart.fill")
                }
                .tag(3)
            
            ProfileView()
                .tabItem {
                    Label("Llogaria", systemImage: "person.fill")
                }
                .tag(4)
        }
        .tint(Color(red: 0.059, green: 0.463, blue: 0.431)) // brand teal
    }
}
