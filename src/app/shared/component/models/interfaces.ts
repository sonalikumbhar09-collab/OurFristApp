export interface Imeeting{
    title: string;
    schedule: {
        date: string;
        time: string;
        location: {
            city: string;
            room: string;
        };
    };
}

export interface Istudent{
    name: string;
    grades: {
        subjects: {
            name: string;
            marks: number;
        }[];
        overall: number;
    };
}

export interface Iemployee{
     id: number;
    info: {
        name: string;
        position: string;
        department: {
            name: string;
            floor: number;
        };
    };
}

export interface Ibooking{
    passenger: {
        name: string;
        age: number;
    };
    trip: {
        from: string;
        to: string;
        date: string;
        seat: {
            type: string;
            number: string;
        };
    };
}

export interface Icourse{
     title: string;
    duration: string;
    instructor: {
        name: string;
        contact: {
            email: string;
            phone: string;
        };
    };
}

export interface Iorder{
    orderId: string;
    customer: {
        name: string;
    };
    items: {
        name: string;
        price: number;
    }[];
    total: number;
}

export interface Iplaylist{
    name: string;
    createdBy: string;
    songs: {
        title: string;
        artist: string;
    }[];
}

export interface Ienrollment{
    student: {
        id: string;
        name: string;
        year: number;
        program: {
            name: string;
            department: string;
        };
    };
    semester: string;
    subjects: {
        code: string;
        title: string;
        credits: number;
    }[];
    advisor: {
        name: string;
        email: string;
    };
}

export interface IpatientRecord{
    patientId: string;
    name: string;
    age: number;
    visit: {
        date: string;
        doctor: {
            name: string;
            department: string;
        };
        prescription: {
            medicine: string;
            dosage: string;
            frequency: string;
        }[];
    };
    insurance: {
        provider: string;
        policyNo: string;
    };
}

export interface Itrasaction{
    account: {
        holder: string;
        number: string;
    };
    details: {
        amount: number;
        type: string;
        date: string;
        branch: {
            name: string;
            ifsc: string;
        };
    };
}

export interface Iproduct{
     name: string;
    price: number;
    manufacturer: {
        brand: string;
        warranty: string;
    };
    reviews: {
        rating: number;
        total: number;
    };
}

export interface Imovie{
    info: {
        title: string;
        director: {
            name: string;
            country: string;
        };
        release: {
            year: number;
            language: string;
        };
    };
}

export interface Ishipment{
    trackingId: string;
    destination: {
        city: string;
        country: string;
    };
    status: {
        current: string;
        lastUpdated: string;
    };
}

export interface Iadmission{
     student: {
        name: string;
        age: number;
    };
    college: {
        name: string;
        course: string;
    };
    session: {
        start: string;
        end: string;
    };
}

export interface Iconference{
    name: string;
    year: number;
    location: {
        city: string;
        venue: string;
    };
    speakers: {
        name: string;
        topic: string;
    }[];
}

export interface Iinvoice{
    invoiceNo: string;
    customer: {
        name: string;
        city: string;
    };
    billing: {
        items: {
            name: string;
            price: number;
        }[];
        total: number;
    };
    date: string;
}

export interface IorderNow{
     orderId: string;
    customer: {
        name: string;
        location: string;
    };
    items: {
        name: string;
        price: number;
    }[];
    totalAmount: number;
    status: string;
}

export interface Iticket {
    passenger: {
        name: string;
        age: number;
    };
    flight: {
        airline: string;
        number: string;
        route: {
            from: string;
            to: string;
        };
    };
    seat: string;
    date: string;
}

export interface ItrasactionBank{
     txnId: string;
    sender: {
        name: string;
        account: string;
    };
    receiver: {
        name: string;
        account: string;
    };
    amount: number;
    date: string;
}

export interface IproductSell{
    id: string;
    title: string;
    specs: {
        processor: string;
        storage: string;
        color: string;
    };
    price: number;
}

export interface IguestBook{
    bookingId: string;
    guest: {
        name: string;
        nights: number;
    };
    hotel: {
        name: string;
        city: string;
    };
    room: {
        type: string;
        number: number;
    };
    checkIn: string;
}

export interface Icart{
     user: {
        name: string;
    };
    items: {
        name: string;
        quantity: number;
        price: number;
    }[];
    total: number;
}

export interface IrestuarantOrder{
    orderId: string;
    customer: {
        name: string;
        table: number;
    };
    items: {
        name: string;
        price: number;
    }[];
    total: number;
}

export interface IclassSchedule{
    subject: string;
    teacher: {
        name: string;
        room: string;
    };
    time: {
        start: string;
        end: string;
    };
}

export interface IecommerceOrder{
    orderId: string;
    customer: {
        name: string;
        contact: {
            email: string;
            phone: string;
        };
        address: {
            street: string;
            city: string;
            pin: number;
        };
    };
    items: {
        name: string;
        qty: number;
        price: number;
    }[];
    payment: {
        mode: string;
        status: string;
    };
    delivery: {
        expected: string;
        status: string;
    };
}