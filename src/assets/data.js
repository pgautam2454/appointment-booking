import {
    LayoutDashboard, Bed, ClipboardCheck, HeartPulse, Hospital, CalendarDays,
    CreditCard, Box, MessageCircleMore
} from 'lucide-react';
import general from './images/general.jpg'
import cardio from './images/cardio.jpg'
import neuro from './images/neuro.jpg'
import dermatology from './images/dermatology.jpg'
import internal from './images/internal-medicine.jpg'
import obstretric from './images/obstretric.jpg'
import oncology from './images/oncology.jpg'
import ortho from './images/ortho.jpg'
import pediatrics from './images/pediatrics.jpg'

export const doctors = [
    {
        id: "doc1",
        name: "Dr. Richard James",
        specialization: "General Physician",
        degree: "MBBS",
        experience: "4 Years",
        about: "Dr. Richard focuses on preventive care and general wellness.",
        fees: 500,
        address: "17th Cross, Richmond Road, Bangalore",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400"
    },
    {
        id: "doc2",
        name: "Dr. Emily Larson",
        specialization: "Gynecologist",
        degree: "MBBS, MD",
        experience: "7 Years",
        about: "Expert in women health and prenatal care.",
        fees: 700,
        address: "Green Park, New Delhi",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400"
    },
    {
        id: "doc3",
        name: "Dr. Christopher Lee",
        specialization: "Dermatologist",
        degree: "MBBS, DDVL",
        experience: "10 Years",
        about: "Specialist in skin treatments and laser surgery.",
        fees: 800,
        address: "Bandra West, Mumbai",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400"
    },
    {
        id: "doc4",
        name: "Dr. Libna Thomas",
        specialization: "Pediatricians",
        degree: "MBBS, DCH",
        experience: "5 Years",
        about: "Dedicated to child healthcare and vaccinations.",
        fees: 450,
        address: "Sector 15, Chandigarh",
        image: "https://images.unsplash.com/photo-1559839734-2b71f1e59816?w=400"
    },
    {
        id: "doc5",
        name: "Dr. Jennifer Garcia",
        specialization: "Neurologist",
        degree: "MBBS, DM",
        experience: "12 Years",
        about: "Expert in brain disorders and nervous system health.",
        fees: 1200,
        address: "Anna Nagar, Chennai",
        image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400"
    },
    {
        id: "doc6",
        name: "Dr. Andrew Williams",
        specialization: "Gastroenterologist",
        degree: "MBBS, MD",
        experience: "8 Years",
        about: "Treating digestive system and liver disorders.",
        fees: 900,
        address: "Salt Lake, Kolkata",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400"
    },
    {
        id: "doc7",
        name: "Dr. Christopher Davis",
        specialization: "General Physician",
        degree: "MBBS",
        experience: "6 Years",
        about: "Focused on primary care and chronic disease management.",
        fees: 400,
        address: "Banjara Hills, Hyderabad",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400"
    },
    {
        id: "doc8",
        name: "Dr. Timothy White",
        specialization: "Dermatologist",
        degree: "MBBS, MD",
        experience: "9 Years",
        about: "Passionate about skin health and cosmetic dermatology.",
        fees: 1000,
        address: "Koramangala, Bangalore",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400"
    },
    {
        id: "doc9",
        name: "Dr. Ava Mitchell",
        specialization: "Gynecologist",
        degree: "MBBS, MS",
        experience: "11 Years",
        about: "Comprehensive care for women’s reproductive health.",
        fees: 750,
        address: "Vasant Kunj, Delhi",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400"
    },
    {
        id: "doc10",
        name: "Dr. Jeffrey King",
        specialization: "Pediatricians",
        degree: "MBBS, MD",
        experience: "15 Years",
        about: "Senior consultant in pediatric medicine.",
        fees: 600,
        address: "Pune Central, Pune",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400"
    },
    {
        id: "doc11",
        name: "Dr. Zoe Kelly",
        specialization: "Neurologist",
        degree: "MBBS, DM",
        experience: "4 Years",
        about: "Treating migraines, epilepsy, and stroke patients.",
        fees: 1100,
        address: "Gomti Nagar, Lucknow",
        image: "https://images.unsplash.com/photo-1559839734-2b71f1e59816?w=400"
    },
    {
        id: "doc12",
        name: "Dr. Patrick Harris",
        specialization: "Gastroenterologist",
        degree: "MBBS, MD",
        experience: "6 Years",
        about: "Specialist in endoscopy and acidity issues.",
        fees: 850,
        address: "Satellite, Ahmedabad",
        image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400"
    },
    {
        id: "doc13",
        name: "Dr. Chloe Evans",
        specialization: "General Physician",
        degree: "MBBS",
        experience: "3 Years",
        about: "Committed to providing affordable primary healthcare.",
        fees: 300,
        address: "Civil Lines, Jaipur",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400"
    },
    {
        id: "doc14",
        name: "Dr. Ryan Martinez",
        specialization: "Dermatologist",
        degree: "MBBS, MD",
        experience: "7 Years",
        about: "Expert in acne and hair loss treatments.",
        fees: 950,
        address: "Whitefield, Bangalore",
        image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400"
    },
    {
        id: "doc15",
        name: "Dr. Amelia Hill",
        specialization: "Gynecologist",
        degree: "MBBS, DGO",
        experience: "8 Years",
        about: "Dedicated gynecological services for all ages.",
        fees: 650,
        address: "Model Town, Ludhiana",
        image: "https://images.unsplash.com/photo-1559839734-2b71f1e59816?w=400"
    },
    {
        id: "doc16",
        name: "Dr. Kim Johnson",
        specialization: "Pediatricians",
        degree: "MBBS, MD",
        experience: "10 Years",
        about: "Compassionate care for infants and adolescents.",
        fees: 550,
        address: "Marine Drive, Kochi",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400"
    },
    {
        id: "doc17",
        name: "Dr. Sarah Adams",
        specialization: "Neurologist",
        degree: "MBBS, DM",
        experience: "14 Years",
        about: "Advanced research in neurodegenerative diseases.",
        fees: 1500,
        address: "Park Street, Kolkata",
        image: "https://images.unsplash.com/photo-1559839734-2b71f1e59816?w=400"
    },
    {
        id: "doc18",
        name: "Dr. Mark Walton",
        specialization: "Gastroenterologist",
        degree: "MBBS, MD",
        experience: "5 Years",
        about: "Helping patients manage IBS and chronic digestion issues.",
        fees: 750,
        address: "Bhopal MP",
        image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400"
    },
    {
        id: "doc19",
        name: "Dr. Peter Wang",
        specialization: "General Physician",
        degree: "MBBS",
        experience: "9 Years",
        about: "Experienced in general surgery and emergency medicine.",
        fees: 500,
        address: "Patna, Bihar",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400"
    },
    {
        id: "doc20",
        name: "Dr. Lisa Ray",
        specialization: "Dermatologist",
        degree: "MBBS, MD",
        experience: "13 Years",
        about: "Specialist in anti-aging and skin cancer detection.",
        fees: 1200,
        address: "Juhu, Mumbai",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400"
    }
];

export const aboutStats = [
    {
        id: 1,
        title: "Efficiency",
        description: "Streamlined appointment scheduling that fits into your busy lifestyle.",
        icon: "ShieldCheck"
    },
    {
        id: 2,
        title: "Convenience",
        description: "Access to a network of trusted healthcare professionals in your area.",
        icon: "CalendarCheck"
    },
    {
        id: 3,
        title: "Personalization",
        description: "Tailored recommendations and reminders to help you stay on top of your health.",
        icon: "Users"
    }
];

export const contactDetails = [
    {
        id: 1,
        title: "OUR OFFICE",
        info1: "54709 Willms Station",
        info2: "Suite 350, Washington, USA",
        type: "address"
    },
    {
        id: 2,
        title: "CONTACT INFO",
        info1: "Tel: (415) 555-0132",
        info2: "Email: admin@doctime.com",
        type: "contact"
    },
    {
        id: 3,
        title: "CAREERS AT DOCTIME",
        info1: "Learn more about our teams and job openings.",
        info2: "",
        type: "career"
    }
];

//dashboard
export const sidebar = [
    {
        icon: LayoutDashboard,
        name: 'Dashboard',
        url: '/admin'
    },
    {
        icon: ClipboardCheck,
        name: 'Appointments',
        url: '/admin/appointment'
    },
    {
        icon: Bed,
        name: 'Patients',
        url: '/admin/patient'
    },
    {
        icon: HeartPulse,
        name: 'Doctors',
        url: '/admin/doctor'
    },
    {
        icon: Hospital,
        name: 'Departments',
        url: '/admin/department'
    },
    {
        icon: CalendarDays,
        name: 'Doctors Schedule',
        url: '/admin/schedules'
    },
    {
        icon: CreditCard,
        name: 'Payments',
        url: '/admin/payment'
    },
    {
        icon: Box,
        name: 'Inventory',
        url: '/admin/inventory'
    },
    {
        icon: MessageCircleMore,
        name: 'Message',
        url: '/admin/message'
    }
];

// dashboard doctors image

export const doctorsImage = [
    {
        img: general,
        heading: 'General Medicine',
        slog: 'Provides comprehensive healthcare services including routing check up, preventine care, and treatment for a wit....',
    },
    {
        img: cardio,
        heading: 'Cardiology ',
        slog: 'Specializes in the diagnosis and treatment of heart-related conditions, offering advanced cardiac care and preventive...',
    },
    {
        img: pediatrics,
        heading: 'Pediatrics',
        slog: 'Dedicated to the health and well-being of children providing specialized care of infants, children, and adole....',
    },
    {
        img: dermatology,
        heading: 'Dermatology',
        slog: 'Focuses on the treatment of skin conditions, offering medical and cosmetic dermatology services to improve sk....',
    },
    {
        img: internal,
        heading: 'Internal Medicine',
        slog: 'Provides primary care for adults, focusing on the prevention, diagnosis, and treatment of adult diseases....',
    },
    {
        img: ortho,
        heading: 'Orthopedics',
        slog: 'Specializes in the treatment of musculoskeletal system disorders including bones, joints, ligaments, tendons,an....',
    },
    {
        img: neuro,
        heading: 'Neurology',
        slog: 'Deals with disorders of the nervous system, offering expert care of conditions affecting the brain, spinal cord and nerous system....',
    },
    {
        img: oncology,
        heading: 'Oncology',
        slog: 'Focuses on the diagnosis and treatment of cancer, providing comprehensive cancer care and support services..',
    },
    {
        img: obstretric,
        heading: 'Obstetrics and Gynecology (OB/GYN)',
        slog: 'Provides care for women health, including pregnanacy childbirth, and reproductive health....',
    }
]