import { Component, OnInit } from '@angular/core';
import { Iadmission, Ibooking, Icart, IclassSchedule, Iconference, Icourse, IecommerceOrder, Iemployee, Ienrollment, IguestBook, Iinvoice, Imeeting, Imovie, Iorder, IorderNow, IpatientRecord, Iplaylist, Iproduct, IproductSell, IrestuarantOrder, Ishipment, Istudent, Iticket, Itrasaction, ItrasactionBank } from '../models/interfaces';
import { Iperson } from '../models/comp-c';

@Component({
  selector: 'app-comp-a',
  templateUrl: './comp-a.component.html',
  styleUrls: ['./comp-a.component.scss']
})
export class CompAComponent implements OnInit {
// person: Iperson = {
//   fname: "Ravi",
//   lname: "Kiran",
//   age: 30,
//   city: "Pune",
//   profession: "Software Engineer",
//   company: "TechUnity Corp",
//   hobby: "cycling",
//   experience: 8,
//   favLang: "JavaScript",
//   petName: "Bruno",
//   petType: "dog",
//   married: "Yes"
// };


  meeting : Imeeting = {
  title: 'Tech Strategy Discussion',
  schedule: {
    date: '2025-12-01',
    time: '4:30 PM',
    location: { city: 'Mumbai', room: 'Conference Hall A' }
  }
};

student: Istudent = {
    name: 'Aisha Khan',
    grades: {
      subjects: [
        { name: 'Math', marks: 92 },
        { name: 'Science', marks: 88 }
      ],
      overall: 90
    }
  };


  employee: Iemployee = {
    id: 1024,
    info: {
      name: 'Rahul Sharma',
      position: 'Frontend Developer',
      department: { name: 'IT', floor: 3 }
    }
  };

 
  booking: Ibooking = {
    passenger: { name: 'Simran Kaur', age: 29 },
    trip: {
      from: 'Delhi',
      to: 'Paris',
      date: '2025-12-25',
      seat: { type: 'Business', number: '12B' }
    }
  };

  
  course: Icourse = {
    title: 'Full Stack Web Development',
    duration: '6 months',
    instructor: {
      name: 'Vikram Patel',
      contact: { email: 'vikram@learnhub.com', phone: '9876543210' }
    }
  };

  
  order: Iorder = {
    orderId: 'ORD-5487',
    customer: { name: 'Anjali Verma' },
    items: [
      { name: 'Laptop', price: 75000 },
      { name: 'Mouse', price: 1200 }
    ],
    total: 76200
  };

  playlist: Iplaylist = {
    name: 'Chill Vibes',
    createdBy: 'Arnav',
    songs: [
      { title: 'Ocean Eyes', artist: 'Billie Eilish' },
      { title: 'Sunflower', artist: 'Post Malone' }
    ]
  };

  enrollment: Ienrollment = {
    student: {
      id: 'ST-303',
      name: 'Divya Nair',
      year: 2,
      program: { name: 'B.Tech CSE', department: 'Computer Science' }
    },
    semester: 'Winter 2025',
    subjects: [
      { code: 'CS501', title: 'Data Structures', credits: 3 },
      { code: 'CS503', title: 'Operating Systems', credits: 4 }
    ],
    advisor: { name: 'Prof. Ajay Kumar', email: 'ajay@univ.edu' }
  };

  patientRecord: IpatientRecord = {
    patientId: 'PT-4523',
    name: 'Rajeev Mehta',
    age: 45,
    visit: {
      date: '2025-10-10',
      doctor: { name: 'Dr. Rakesh Sinha', department: 'Cardiology' },
      prescription: [
        { medicine: 'Aspirin', dosage: '75mg', frequency: 'Once Daily' },
        { medicine: 'Atorvastatin', dosage: '10mg', frequency: 'Night' }
      ]
    },
    insurance: { provider: 'MediCare', policyNo: 'MC-9988' }
  };

  
  transaction: Itrasaction = {
    account: { holder: 'Farhan Ali', number: 'XXXX-7865' },
    details: {
      amount: 15000,
      type: 'Credit',
      date: '2025-11-09',
      branch: { name: 'Andheri', ifsc: 'SBIN0001234' }
    }
  };

  product: Iproduct = {
    name: 'Wireless Headphones',
    price: 4999,
    manufacturer: { brand: 'SoundMax', warranty: '1 year' },
    reviews: { rating: 4.5, total: 230 }
  };

  
  movie: Imovie = {
    info: {
      title: 'Interstellar',
      director: { name: 'Christopher Nolan', country: 'UK' },
      release: { year: 2014, language: 'English' }
    }
  };

  
  shipment: Ishipment = {
    trackingId: 'TRK9845',
    destination: { city: 'Chennai', country: 'India' },
    status: { current: 'In Transit', lastUpdated: '2025-11-07' }
  };

  
  admission: Iadmission = {
    student: { name: 'Rohan Mehta', age: 19 },
    college: { name: 'IIT Bombay', course: 'B.Tech CSE' },
    session: { start: '2025-07-01', end: '2029-05-31' }
  };

  
  conference: Iconference = {
    name: 'JSConf India',
    year: 2025,
    location: { city: 'Goa', venue: 'IT Convention Center' },
    speakers: [
      { name: 'Tanvi Singh', topic: 'Web Performance' },
      { name: 'Harish Nair', topic: 'Angular Best Practices' }
    ]
  };

  invoice: Iinvoice = {
    invoiceNo: 'INV-2048',
    customer: { name: 'Pooja Desai', city: 'Ahmedabad' },
    billing: {
      items: [
        { name: 'Smartphone', price: 24000 },
        { name: 'Charger', price: 1500 }
      ],
      total: 25500
    },
    date: '2025-10-20'
  };

  
  orderNow: IorderNow = {
    orderId: 'ORD-7856',
    customer: { name: 'Ravi Kumar', location: 'Delhi' },
    items: [
      { name: 'Wireless Mouse', price: 899 },
      { name: 'Keyboard', price: 1299 }
    ],
    totalAmount: 2198,
    status: 'Delivered'
  };

  ticket: Iticket = {
    passenger: { name: 'Neha Sharma', age: 29 },
    flight: {
      airline: 'Air India',
      number: 'AI-302',
      route: { from: 'Mumbai', to: 'Singapore' }
    },
    seat: '14B',
    date: '2025-12-04'
  };

  transactionBank: ItrasactionBank = {
    txnId: 'TXN987654',
    sender: { name: 'Kiran Verma', account: 'SB-9820' },
    receiver: { name: 'Manoj Das', account: 'SB-7411' },
    amount: 5000,
    date: '2025-11-02'
  };

  
  productSell: IproductSell = {
    id: 'PRD-501',
    title: 'MacBook Air M3',
    specs: { processor: 'Apple M3', storage: '512GB SSD', color: 'Midnight' },
    price: 134999
  };

  guestBook: IguestBook = {
    bookingId: 'HTL-3342',
    guest: { name: 'Rekha Joshi', nights: 3 },
    hotel: { name: 'Blue Lagoon', city: 'Goa' },
    room: { type: 'Deluxe', number: 407 },
    checkIn: '2025-12-20'
  };

  
  cart: Icart = {
    user: { name: 'Simran Kaur' },
    items: [
      { name: 'T-shirt', quantity: 2, price: 799 },
      { name: 'Sneakers', quantity: 1, price: 2999 }
    ],
    total: 4597
  };

  restaurantOrder: IrestuarantOrder = {
    orderId: 'RES-9807',
    customer: { name: 'Pratik Deshmukh', table: 5 },
    items: [
      { name: 'Paneer Tikka', price: 320 },
      { name: 'Butter Naan', price: 60 }
    ],
    total: 380
  };

  
  classSchedule: IclassSchedule = {
    subject: 'Mathematics',
    teacher: { name: 'Mr. Rajesh', room: '201A' },
    time: { start: '10:00 AM', end: '11:00 AM' }
  };

  
  ecommerceOrder :IecommerceOrder = {
    orderId: 'ORD-9999',
    customer: {
      name: 'Tanya Kapoor',
      contact: { email: 'tanya.kapoor@mail.com', phone: '9876543210' },
      address: {
        street: '45, Rosewood Apartments',
        city: 'Gurgaon',
        pin: 122002
      }
    },
    items: [
      { name: 'iPhone 15', qty: 1, price: 79999 },
      { name: 'AirPods Pro', qty: 1, price: 24999 }
    ],
    payment: { mode: 'Credit Card', status: 'Paid' },
    delivery: { expected: '2025-11-12', status: 'Dispatched' }
  };




  constructor() { }

  ngOnInit(): void {
  }

}
