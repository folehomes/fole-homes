import SwiftUI

struct AddListingView: View {
    @Environment(\.dismiss) private var dismiss
    
    @State private var title = ""
    @State private var price = ""
    @State private var listingType: ListingType = .sale
    @State private var propertyType: PropertyType = .apartment
    @State private var city = "Tirana"
    @State private var area = ""
    @State private var bedrooms = 2
    @State private var size = ""
    @State private var agentName = "Ju"
    @State private var agentPhone = "+355 69 000 0000"
    
    var body: some View {
        NavigationStack {
            Form {
                Section("Home details") {
                    TextField("Listing title", text: $title)
                    
                    Picker("Lloji", selection: $listingType) {
                        Text("For sale").tag(ListingType.sale)
                        Text("For rent").tag(ListingType.rent)
                    }
                    .pickerStyle(.segmented)
                    
                    Picker("Lloji i pronës", selection: $propertyType) {
                        ForEach(PropertyType.allCases, id: \.self) { t in
                            Text(t.displayName).tag(t)
                        }
                    }
                    
                    TextField("City", text: $city)
                    TextField("Neighborhood", text: $area)
                    
                    HStack {
                        Text("Bedrooms")
                        Spacer()
                        Stepper("\(bedrooms)", value: $bedrooms, in: 0...8)
                    }
                    
                    TextField("Price (€)", text: $price)
                        .keyboardType(.numberPad)
                    TextField("Size (m²)", text: $size)
                        .keyboardType(.numberPad)
                }
                
                Section("Contact") {
                    TextField("Your name", text: $agentName)
                    TextField("Phone", text: $agentPhone)
                }
            }
            .navigationTitle("New home")
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Cancel") { dismiss() }
                }
                ToolbarItem(placement: .confirmationAction) {
                    Button("Publish") {
                        // For demo we just dismiss; in real app add to a local array or SwiftData
                        dismiss()
                    }
                    .disabled(title.isEmpty || price.isEmpty)
                }
            }
        }
    }
}
