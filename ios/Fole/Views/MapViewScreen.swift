import SwiftUI
import MapKit

struct MapViewScreen: View {
    @State private var position = MapCameraPosition.region(
        MKCoordinateRegion(
            center: CLLocationCoordinate2D(latitude: 41.3, longitude: 19.8),
            span: MKCoordinateSpan(latitudeDelta: 1.6, longitudeDelta: 2.2)
        )
    )
    
    @State private var selectedListing: Listing?
    @State private var savedIds: Set<String> = []
    
    var body: some View {
        NavigationStack {
            Map(position: $position, selection: $selectedListing) {
                ForEach(Listing.sampleListings) { listing in
                    Annotation(listing.title, coordinate: CLLocationCoordinate2D(latitude: listing.lat, longitude: listing.lng)) {
                        Button {
                            selectedListing = listing
                        } label: {
                            VStack(spacing: 0) {
                                Text(listing.priceDisplay)
                                    .font(.caption2.bold())
                                    .padding(.horizontal, 8)
                                    .padding(.vertical, 3)
                                    .background(Color.brand)
                                    .foregroundStyle(.white)
                                    .clipShape(Capsule())
                                
                                Image(systemName: "mappin.circle.fill")
                                    .font(.title2)
                                    .foregroundStyle(Color.brand)
                            }
                        }
                    }
                    .tag(listing)
                }
            }
            .mapStyle(.standard)
            .navigationTitle("Homes map")
            .sheet(item: $selectedListing) { listing in
                ListingDetailView(listing: listing)
            }
            .overlay(alignment: .bottom) {
                Text("Explore \(Listing.sampleListings.count) homes on the map")
                    .font(.footnote)
                    .padding(.horizontal, 14)
                    .padding(.vertical, 8)
                    .background(.ultraThinMaterial)
                    .clipShape(Capsule())
                    .padding(.bottom, 24)
            }
        }
    }
}
