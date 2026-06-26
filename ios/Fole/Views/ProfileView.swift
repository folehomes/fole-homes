import SwiftUI

struct ProfileView: View {
    @State private var showingAdd = false
    
    var body: some View {
        NavigationStack {
            List {
                Section {
                    HStack {
                        Image(systemName: "person.crop.circle.fill")
                            .font(.system(size: 52))
                            .foregroundStyle(.secondary)
                        
                        VStack(alignment: .leading) {
                            Text("Agon Abazi")
                                .font(.title3.bold())
                            Text("Përdorues i regjistruar")
                                .foregroundStyle(.secondary)
                        }
                    }
                    .padding(.vertical, 6)
                }
                
                Section("Veprime") {
                    Button {
                        showingAdd = true
                    } label: {
                        Label("List a home", systemImage: "plus.circle")
                    }
                    
                    Button {
                        // demo
                    } label: {
                        Label("Saved searches", systemImage: "bell")
                    }
                    
                    Button {
                        // demo
                    } label: {
                        Label("Njoftimet", systemImage: "bell.badge")
                    }
                }
                
                Section("Llogaria") {
                    Button("Edit profile") {}
                    Button("Change password") {}
                    Button(role: .destructive) {
                        // logout demo
                    } label: {
                        Text("Log out")
                    }
                }
                
                Section {
                    Text("Fole Homes v0.1 • iOS")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }
            }
            .navigationTitle("Llogaria")
            .sheet(isPresented: $showingAdd) {
                AddListingView()
            }
        }
    }
}
