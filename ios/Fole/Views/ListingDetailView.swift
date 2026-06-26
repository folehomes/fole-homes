import SwiftUI
import MapKit

struct ListingDetailView: View {
    let listing: Listing
    @Environment(\.dismiss) private var dismiss
    @State private var isSaved = false
    @State private var showingContact = false
    
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 0) {
                    // Image carousel
                    TabView {
                        ForEach(listing.images, id: \.self) { urlString in
                            AsyncImage(url: URL(string: urlString)) { image in
                                image.resizable().aspectRatio(contentMode: .fill)
                            } placeholder: {
                                Rectangle().fill(.gray.opacity(0.15))
                            }
                        }
                    }
                    .frame(height: 280)
                    .tabViewStyle(.page(indexDisplayMode: .automatic))
                    
                    VStack(alignment: .leading, spacing: 18) {
                        // Price + badge
                        HStack {
                            Text(listing.priceDisplay)
                                .font(.largeTitle.bold())
                                .foregroundStyle(Color.brand)
                            
                            Spacer()
                            
                            Text(listing.listingType.displayName)
                                .font(.callout.bold())
                                .padding(.horizontal, 14)
                                .padding(.vertical, 6)
                                .background(listing.listingType == .sale ? Color.green : Color.blue)
                                .foregroundStyle(.white)
                                .clipShape(Capsule())
                        }
                        
                        Text(listing.title)
                            .font(.title2.bold())
                        
                        HStack {
                            Image(systemName: "mappin.circle.fill")
                            Text("\(listing.location.area), \(listing.location.city)")
                        }
                        .foregroundStyle(.secondary)
                        
                        // Quick stats
                        HStack(spacing: 16) {
                            Label("\(listing.bedrooms) dhoma", systemImage: "bed.double")
                            Label("\(Int(listing.size)) m²", systemImage: "square")
                            if listing.bathrooms > 0 {
                                Label("\(listing.bathrooms) banjo", systemImage: "shower")
                            }
                        }
                        .font(.subheadline)
                        
                        Divider()
                        
                        // Description
                        Text("Përshkrimi")
                            .font(.headline)
                        Text(listing.description)
                            .foregroundStyle(.secondary)
                        
                        // Features
                        if !listing.features.isEmpty {
                            Text("Veçori")
                                .font(.headline)
                            FlowLayout(spacing: 8) {
                                ForEach(listing.features, id: \.self) { f in
                                    Text(f)
                                        .font(.caption)
                                        .padding(.horizontal, 12)
                                        .padding(.vertical, 7)
                                        .background(Color(.systemGray6))
                                        .clipShape(Capsule())
                                }
                            }
                        }
                        
                        // Map
                        VStack(alignment: .leading, spacing: 8) {
                            Text("Vendndodhja")
                                .font(.headline)
                            
                            Map(initialPosition: .region(MKCoordinateRegion(
                                center: CLLocationCoordinate2D(latitude: listing.lat, longitude: listing.lng),
                                span: MKCoordinateSpan(latitudeDelta: 0.015, longitudeDelta: 0.015)
                            ))) {
                                Marker(listing.location.city, coordinate: CLLocationCoordinate2D(latitude: listing.lat, longitude: listing.lng))
                            }
                            .frame(height: 220)
                            .cornerRadius(16)
                        }
                        
                        // Agent
                        VStack(alignment: .leading, spacing: 8) {
                            Text("Agjenti")
                                .font(.headline)
                            
                            HStack {
                                VStack(alignment: .leading) {
                                    Text(listing.agent.name).bold()
                                    if let agency = listing.agent.agency {
                                        Text(agency).font(.subheadline).foregroundStyle(.secondary)
                                    }
                                }
                                Spacer()
                                Button {
                                    showingContact = true
                                } label: {
                                    Label("Kontakt", systemImage: "phone.fill")
                                        .padding(.horizontal, 16)
                                        .padding(.vertical, 10)
                                        .background(Color.brand)
                                        .foregroundStyle(.white)
                                        .clipShape(Capsule())
                                }
                            }
                        }
                    }
                    .padding()
                }
            }
            .ignoresSafeArea(edges: .top)
            .toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    Button("Mbyll") { dismiss() }
                }
                ToolbarItem(placement: .topBarTrailing) {
                    Button {
                        isSaved.toggle()
                    } label: {
                        Image(systemName: isSaved ? "heart.fill" : "heart")
                            .foregroundStyle(isSaved ? .red : .primary)
                    }
                }
            }
            .confirmationDialog("Contact agent", isPresented: $showingContact) {
                Button("Thirr \(listing.agent.phone)") {
                    if let url = URL(string: "tel://\(listing.agent.phone.replacingOccurrences(of: "+", with: "00"))") {
                        UIApplication.shared.open(url)
                    }
                }
                Button("WhatsApp") {
                    let msg = "Përshëndetje, jam i interesuar për \(listing.title)"
                    if let url = URL(string: "https://wa.me/\(listing.agent.phone.replacingOccurrences(of: "+", with: ""))?text=\(msg.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed) ?? "")") {
                        UIApplication.shared.open(url)
                    }
                }
                Button("Anulo", role: .cancel) {}
            }
        }
    }
}

// Simple flow layout for tags
struct FlowLayout<Content: View>: View {
    let spacing: CGFloat
    @ViewBuilder let content: Content
    
    var body: some View {
        // Simple implementation using HStack wrapping via LazyVGrid approximation
        LazyVGrid(columns: [GridItem(.adaptive(minimum: 80), spacing: spacing)], spacing: spacing) {
            content
        }
    }
}
