import SwiftUI
import SwiftData

struct SavedView: View {
    @Query private var saved: [SavedListing]
    @State private var selectedListing: Listing?
    
    private var savedListings: [Listing] {
        let ids = Set(saved.map { $0.listingId })
        return Listing.sampleListings.filter { ids.contains($0.id) }
    }
    
    var body: some View {
        NavigationStack {
            Group {
                if savedListings.isEmpty {
                    ContentUnavailableView(
                        "No saved homes yet",
                        systemImage: "heart",
                        description: Text("Prekni ❤️ në një kartë për ta ruajtur.")
                    )
                } else {
                    ScrollView {
                        LazyVStack(spacing: 16) {
                            ForEach(savedListings) { listing in
                                ListingCard(
                                    listing: listing,
                                    isSaved: true
                                ) {
                                    selectedListing = listing
                                } onToggleSave: {
                                    // TODO: delete from SwiftData
                                }
                            }
                        }
                        .padding(.horizontal)
                        .padding(.top)
                    }
                }
            }
            .navigationTitle("Të ruajturat")
            .sheet(item: $selectedListing) { listing in
                ListingDetailView(listing: listing)
            }
        }
    }
}
