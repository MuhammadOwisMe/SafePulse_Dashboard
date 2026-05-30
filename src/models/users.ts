// src/models/User.ts

export interface UserData {
    address: string;          // From image_48c354.png
    createdAt: string;        // From image_48c354.png
    dob: string;              // From image_48c354.png
    email: string;            // From image_48c354.png
    emergencyContact: string; // From image_48c354.png
    firstName: string;        // From image_48c354.png
    fullName: string;         // From image_48c354.png
    lastName: string;         // From image_48c354.png
    phone: string;            // From image_48c354.png

    // These might be in a different collection, but added here for the UI
    status?: 'active' | 'inactive';
    latitude?: number;
    longitude?: number;
}