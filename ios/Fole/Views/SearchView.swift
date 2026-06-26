import SwiftUI

struct SearchView: View {
    @State private var searchText = ""
    @State private var showingFilters = false
    @State private var selectedListing: Listing?
    @State private var filters = SearchFilters()
    @State private var savedIds: Set<String> = []
    @State private var sort: SortOption = .newest
    
    var initialCity: String?
    
    enum SortOption: String, CaseIterable {
        case newest = "Më të rejat"
        case priceLow = "Çmimi i ulët"
        case priceHigh = "Çmimi i lartë"
    }
    
    var filteredListings: [Listing] {
        var result = Listing.sampleListings
        
        if !searchText.isEmpty {
            result = result.filter { listing in
                listing.title.lowercased().contains(searchText.lowercased()) ||
                listing.titleEn.lowercased().contains(searchText.lowercased()) ||
                listing.location.city.lowercased().contains(searchText.lowercased())
            }
        }
        
        // Apply filters
        if !filters.cities.isEmpty {
            result = result.filter { filters.cities.contains($0.location.city) }
        }
        if !filters.propertyTypes.isEmpty {
            result = result.filter { filters.propertyTypes.contains($0.propertyType) }
        }
        if !filters.listingTypes.isEmpty {
            result = result.filter { filters.listingTypes.contains($0.listingType) }
        }
        result = result.filter { $0.price >= filters.minPrice && $0.price <= filters.maxPrice }
        if filters.minBedrooms > 0 {
            result = result.filter { $0.bedrooms >= filters.minBedrooms }
        }
        
        // Sort
        switch sort {
        case .newest:
            result.sort { $0.postedAt > $1.postedAt }
        case .priceLow:
            result.sort { $0.price < $1.price }
        case .priceHigh:
            result.sort { $0.price > $1.price }
        }
        
        return result
    }
    
    var body: some View {
        NavigationStack {
            VStack(spacing: 0) {
                // Search bar
                HStack {
                    Image(systemName: "magnifyingglass")
                    TextField("Search city, neighborhood or keyword...", text: $searchText)
                        .textFieldStyle(.plain)
                    
                    Button {
                        showingFilters = true
                    } label: {
                        Image(systemName: "line.3.horizontal.decrease.circle")
                            .foregroundStyle(.tint)
                    }
                }
                .padding()
                .background(Color(.systemGray6))
                .cornerRadius(14)
                .padding(.horizontal)
                
                // Results header
                HStack {
                    Text("\(filteredListings.count) homes")
                        .foregroundStyle(.secondary)
                        .font(.subheadline)
                    Spacer()
                    
                    Menu {
                        ForEach(SortOption.allCases, id: \.self) { option in
                            Button(option.rawValue) { sort = option }
                        }
                    } label: {
                        HStack(spacing: 4) {
                            Text(sort.rawValue)
                            Image(systemName: "chevron.down")
                        }
                        .font(.caption)
                    }
                }
                .padding(.horizontal)
                .padding(.vertical, 8)
                
                ScrollView {
                    LazyVStack(spacing: 16) {
                        ForEach(filteredListings) { listing in
                            ListingCard(
                                listing: listing,
                                isSaved: savedIds.contains(listing.id)
                            ) {
                                selectedListing = listing
                            } onToggleSave: {
                                toggleSave(listing.id)
                            }
                        }
                    }
                    .padding(.horizontal)
                    .padding(.bottom, 90)
                }
            }
            .navigationTitle("Search")
            .sheet(isPresented: $showingFilters) {
                FiltersSheet(filters: $filters)
            }
            .sheet(item: $selectedListing) { listing in
                ListingDetailView(listing: listing)
            }
            .onAppear {
                if let city = initialCity, filters.cities.isEmpty {
                    filters.cities.insert(city)
                }
            }
        }
    }
    
    private func toggleSave(_ id: String) {
        if savedIds.contains(id) { savedIds.remove(id) } else { savedIds.insert(id) }
    }
}

struct SearchFilters {
    var cities: Set<String> = []
    var propertyTypes: Set<PropertyType> = []
    var listingTypes: Set<ListingType> = []
    var minPrice: Double = 0
    var maxPrice: Double = 1_000_000
    var minBedrooms: Int = 0
}

struct FiltersSheet: View {
    @Binding var filters: SearchFilters
    @Environment(\.dismiss) private var dismiss
    
    let allCities = ["Tirana", "Durrës", "Vlorë", "Shkodër", "Sarandë", "Prishtina", "Prizren", "Pejë", "Gjilan"]
    
    var body: some View {
        NavigationStack {
            Form {
                Section("Listing type") {
                    Toggle("For sale", isOn: Binding(
                        get: { filters.listingTypes.contains(.sale) },
                        set: { $0 ? filters.listingTypes.insert(.sale) : filters.listingTypes.remove(.sale) }
                    ))
                    Toggle("For rent", isOn: Binding(
                        get: { filters.listingTypes.contains(.rent) },
                        set: { $0 ? filters.listingTypes.insert(.rent) : filters.listingTypes.remove(.rent) }
                    ))
                }
                
                Section("City") {
                    ForEach(allCities, id: \.self) { city in
                        Toggle(city, isOn: Binding(
                            get: { filters.cities.contains(city) },
                            set: { $0 ? filters.cities.insert(city) : filters.cities.remove(city) }
                        ))
                    }
                }
                
                Section("Property type") {
                    ForEach(PropertyType.allCases, id: \.self) { type in
                        Toggle(type.displayName, isOn: Binding(
                            get: { filters.propertyTypes.contains(type) },
                            set: { $0 ? filters.propertyTypes.insert(type) : filters.propertyTypes.remove(type) }
                        ))
                    }
                }
                
                Section("Bedrooms") {
                    Stepper("Min \(filters.minBedrooms) dhoma", value: $filters.minBedrooms, in: 0...6)
                }
                
                Section("Price") {
                    HStack {
                        TextField("Min", value: $filters.minPrice, format: .number)
                        Text("—")
                        TextField("Max", value: $filters.maxPrice, format: .number)
                    }
                }
            }
            .navigationTitle("Filters")
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("Search") { dismiss() }
                }
                ToolbarItem(placement: .cancellationAction) {
                    Button("Clear") {
                        filters = SearchFilters()
                    }
                }
            }
        }
    }
}
