import SwiftUI

struct ExploreView: View {
    @State private var savedIds: Set<String> = []
    @State private var selectedListing: Listing?
    
    let featured = Array(Listing.sampleListings.prefix(6))
    
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 24) {
                    // Hero
                    VStack(alignment: .leading, spacing: 8) {
                        Text("Fole")
                            .font(.largeTitle.bold())
                        Text("Homes in Albania & Kosovo")
                            .font(.title3)
                            .foregroundStyle(.secondary)
                    }
                    .padding(.horizontal)
                    .padding(.top)
                    
                    // Quick cities
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 12) {
                            ForEach(["Tirana", "Prishtina", "Durrës", "Vlorë", "Prizren", "Sarandë"], id: \.self) { city in
                                NavigationLink(value: city) {
                                    Text(city)
                                        .font(.subheadline.weight(.medium))
                                        .padding(.horizontal, 16)
                                        .padding(.vertical, 10)
                                        .background(Color(.systemGray6))
                                        .clipShape(Capsule())
                                }
                            }
                        }
                        .padding(.horizontal)
                    }
                    
                    // Featured
                    VStack(alignment: .leading) {
                        HStack {
                            Text("Featured homes")
                                .font(.title2.bold())
                            Spacer()
                            NavigationLink("Shiko të gjitha", value: "all")
                                .font(.subheadline)
                                .foregroundStyle(Color.brand)
                        }
                        .padding(.horizontal)
                        
                        LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 16) {
                            ForEach(featured) { listing in
                                ListingCard(listing: listing, isSaved: savedIds.contains(listing.id)) {
                                    selectedListing = listing
                                } onToggleSave: {
                                    toggleSave(listing.id)
                                }
                            }
                        }
                        .padding(.horizontal)
                    }
                }
            }
            .navigationDestination(for: String.self) { value in
                if value == "all" {
                    SearchView()
                } else {
                    SearchView(initialCity: value)
                }
            }
            .sheet(item: $selectedListing) { listing in
                ListingDetailView(listing: listing)
            }
            .onAppear {
                // In real app load saved from SwiftData
            }
        }
    }
    
    private func toggleSave(_ id: String) {
        if savedIds.contains(id) {
            savedIds.remove(id)
        } else {
            savedIds.insert(id)
        }
    }
}
