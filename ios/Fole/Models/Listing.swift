import Foundation
import SwiftData

enum PropertyType: String, CaseIterable, Codable {
    case apartment = "apartment"
    case house = "house"
    case villa = "villa"
    case land = "land"
    case commercial = "commercial"
    
    var displayName: String {
        switch self {
        case .apartment: return "Apartment"
        case .house: return "House"
        case .villa: return "Villa"
        case .land: return "Land"
        case .commercial: return "Commercial"
        }
    }
}

enum ListingType: String, CaseIterable, Codable {
    case sale = "sale"
    case rent = "rent"
    
    var displayName: String {
        switch self {
        case .sale: return "For sale"
        case .rent: return "For rent"
        }
    }
}

struct Location: Codable, Hashable {
    let city: String
    let area: String
    let country: String
}

struct Agent: Codable, Hashable {
    let name: String
    let phone: String
    let agency: String?
}

struct Listing: Identifiable, Codable, Hashable {
    let id: String
    let title: String
    let titleEn: String
    let price: Double
    let currency: String
    let listingType: ListingType
    let propertyType: PropertyType
    let location: Location
    let bedrooms: Int
    let bathrooms: Int
    let size: Double
    let description: String
    let descriptionEn: String
    let features: [String]
    let images: [String]
    let agent: Agent
    let postedAt: Date
    let lat: Double
    let lng: Double
    
    var priceDisplay: String {
        let formatter = NumberFormatter()
        formatter.numberStyle = .currency
        formatter.currencyCode = "EUR"
        formatter.maximumFractionDigits = 0
        let str = formatter.string(from: NSNumber(value: price)) ?? "€\(price)"
        return listingType == .rent ? "\(str) / muaj" : str
    }
    
    static let sampleListings: [Listing] = [
        Listing(
            id: "pr-001",
            title: "Apartament modern 2+1 në Bllok, Tiranë",
            titleEn: "Modern 2+1 Apartment in Blloku, Tirana",
            price: 165000,
            currency: "EUR",
            listingType: .sale,
            propertyType: .apartment,
            location: Location(city: "Tirana", area: "Blloku", country: "Albania"),
            bedrooms: 2, bathrooms: 2, size: 92,
            description: "Apartament i ri me pamje të shkëlqyer nga Blloku. Kuzhinë e pajisur plotësisht, ballkon i madh dhe parkim.",
            descriptionEn: "Brand new apartment with stunning views in the heart of Blloku.",
            features: ["Balcon", "Kuzhinë e pajisur", "Kondicioner", "Parkim", "Ashensor"],
            images: [
                "https://picsum.photos/id/1015/1200/800",
                "https://picsum.photos/id/160/1200/800",
                "https://picsum.photos/id/201/1200/800"
            ],
            agent: Agent(name: "Arben Hoxha", phone: "+355691234567", agency: "Fole Homes"),
            postedAt: Calendar.current.date(byAdding: .day, value: -6, to: Date())!,
            lat: 41.3215, lng: 19.8136
        ),
        Listing(
            id: "pr-002",
            title: "Shtëpi me 4 dhoma në Kodër-Kamëz",
            titleEn: "4 Bedroom House in Kodër-Kamëz",
            price: 245000,
            currency: "EUR",
            listingType: .sale,
            propertyType: .house,
            location: Location(city: "Tirana", area: "Kodër-Kamëz", country: "Albania"),
            bedrooms: 4, bathrooms: 3, size: 210,
            description: "Shtëpi e madhe familjare me kopsht privat dhe garazh.",
            descriptionEn: "Spacious family home with private garden and garage.",
            features: ["Kopsht", "Garazh", "Kamin"],
            images: ["https://picsum.photos/id/251/1200/800", "https://picsum.photos/id/1005/1200/800"],
            agent: Agent(name: "Mirela Berisha", phone: "+355689876543", agency: "Tirana Homes"),
            postedAt: Calendar.current.date(byAdding: .day, value: -8, to: Date())!,
            lat: 41.3781, lng: 19.7926
        ),
        Listing(
            id: "pr-003",
            title: "Apartament 3+1 me pamje nga deti – Durrës",
            titleEn: "Sea View 3+1 Apartment – Durrës",
            price: 2100,
            currency: "EUR",
            listingType: .rent,
            propertyType: .apartment,
            location: Location(city: "Durrës", area: "Plazh", country: "Albania"),
            bedrooms: 3, bathrooms: 2, size: 118,
            description: "Apartament luksoz direkt në plazh me pamje të plotë të detit.",
            descriptionEn: "Luxury apartment right on the beach with full sea view.",
            features: ["Pamje nga deti", "Ballkon i madh", "Pajisur plotësisht"],
            images: ["https://picsum.photos/id/1036/1200/800", "https://picsum.photos/id/201/1200/800"],
            agent: Agent(name: "Kujtim Leka", phone: "+355674452211", agency: "Adriatic Properties"),
            postedAt: Calendar.current.date(byAdding: .day, value: -4, to: Date())!,
            lat: 41.3135, lng: 19.4484
        ),
        Listing(
            id: "pr-005",
            title: "Apartament 1+1 në Qendrën e Prishtinës",
            titleEn: "1+1 Apartment in Central Pristina",
            price: 95000,
            currency: "EUR",
            listingType: .sale,
            propertyType: .apartment,
            location: Location(city: "Prishtina", area: "Qendër", country: "Kosovo"),
            bedrooms: 1, bathrooms: 1, size: 52,
            description: "Apartament i vogël por shumë i mirëmbajtur në zemrën e Prishtinës.",
            descriptionEn: "Small but very well-maintained apartment in the heart of Pristina.",
            features: ["Qendër", "Afër transportit", "Kondicioner"],
            images: ["https://picsum.photos/id/201/1200/800"],
            agent: Agent(name: "Vjosa Berisha", phone: "+38344112334", agency: "Prishtina Properties"),
            postedAt: Calendar.current.date(byAdding: .day, value: -3, to: Date())!,
            lat: 42.6629, lng: 21.1655
        ),
        Listing(
            id: "pr-009",
            title: "Vilë luksoze në Pejë me pamje malore",
            titleEn: "Luxury Villa in Peja with Mountain Views",
            price: 320000,
            currency: "EUR",
            listingType: .sale,
            propertyType: .villa,
            location: Location(city: "Pejë", area: "Qendër", country: "Kosovo"),
            bedrooms: 4, bathrooms: 3, size: 265,
            description: "Vilë e re me arkitekturë moderne dhe pamje të mrekullueshme të Bjeshkëve.",
            descriptionEn: "Newly built villa with modern architecture and mountain views.",
            features: ["Pamje malore", "Pishinë", "Garazh 2 makina"],
            images: ["https://picsum.photos/id/30/1200/800", "https://picsum.photos/id/251/1200/800"],
            agent: Agent(name: "Blerta Morina", phone: "+38345998112", agency: "Kosova Villas"),
            postedAt: Calendar.current.date(byAdding: .day, value: -7, to: Date())!,
            lat: 42.6591, lng: 20.2885
        )
    ]
}

// SwiftData model for persistence
@Model
final class SavedListing {
    @Attribute(.unique) var listingId: String
    
    init(listingId: String) {
        self.listingId = listingId
    }
}
