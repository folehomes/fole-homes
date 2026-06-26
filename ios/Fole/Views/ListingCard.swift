import SwiftUI

struct ListingCard: View {
    let listing: Listing
    let isSaved: Bool
    let onTap: () -> Void
    let onToggleSave: () -> Void
    
    var body: some View {
        Button(action: onTap) {
            VStack(alignment: .leading, spacing: 0) {
                ZStack(alignment: .topTrailing) {
                    AsyncImage(url: URL(string: listing.images.first ?? "")) { image in
                        image.resizable().aspectRatio(contentMode: .fill)
                    } placeholder: {
                        Rectangle().fill(.gray.opacity(0.2))
                    }
                    .frame(height: 140)
                    .clipped()
                    .cornerRadius(16, corners: [.topLeft, .topRight])
                    
                    Button {
                        onToggleSave()
                    } label: {
                        Image(systemName: isSaved ? "heart.fill" : "heart")
                            .foregroundStyle(isSaved ? .red : .white)
                            .padding(8)
                            .background(.ultraThinMaterial)
                            .clipShape(Circle())
                            .padding(8)
                    }
                    
                    Text(listing.listingType.displayName)
                        .font(.caption.bold())
                        .padding(.horizontal, 10)
                        .padding(.vertical, 4)
                        .background(listing.listingType == .sale ? Color.green : Color.blue)
                        .foregroundStyle(.white)
                        .clipShape(Capsule())
                        .padding(8)
                }
                
                VStack(alignment: .leading, spacing: 4) {
                    Text(listing.title)
                        .font(.headline)
                        .lineLimit(2)
                        .foregroundStyle(.primary)
                    
                    Text("\(listing.location.area), \(listing.location.city)")
                        .font(.subheadline)
                        .foregroundStyle(.secondary)
                    
                    HStack(spacing: 10) {
                        if listing.bedrooms > 0 {
                            Label("\(listing.bedrooms)", systemImage: "bed.double")
                        }
                        Text("\(Int(listing.size)) m²")
                        if listing.bathrooms > 0 {
                            Label("\(listing.bathrooms)", systemImage: "shower")
                        }
                    }
                    .font(.caption)
                    .foregroundStyle(.secondary)
                    
                    Text(listing.priceDisplay)
                        .font(.title3.bold())
                        .foregroundStyle(Color.brand)
                        .padding(.top, 2)
                }
                .padding(12)
            }
            .background(Color(.systemBackground))
            .clipShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
            .shadow(color: .black.opacity(0.06), radius: 8, x: 0, y: 3)
        }
        .buttonStyle(.plain)
    }
}

// Helper for rounded corners
extension View {
    func cornerRadius(_ radius: CGFloat, corners: UIRectCorner) -> some View {
        clipShape(RoundedCorner(radius: radius, corners: corners))
    }
}

struct RoundedCorner: Shape {
    var radius: CGFloat = .infinity
    var corners: UIRectCorner = .allCorners
    
    func path(in rect: CGRect) -> Path {
        let path = UIBezierPath(roundedRect: rect, byRoundingCorners: corners, cornerRadii: CGSize(width: radius, height: radius))
        return Path(path.cgPath)
    }
}
