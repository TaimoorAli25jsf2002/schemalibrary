import React, { useState } from "react";
import Footer from "./components/Footer";


// ----------------- Systems Data (11 systems) -----------------
const systems = [
  // 1️⃣ Hospital Management System
  {
    id: "hospital",
    title: "Hospital Management System",
    description: "Core entities for a hospital: Doctors, Patients, Appointments, Departments.",
    entities: [
      {
        name: "Doctor",
        fields: ["name: String", "specialization: String", "phone: String", "department: ObjectId -> Department"],
        code: `const doctorSchema = new Schema({
  name: String,
  specialization: String,
  phone: String,
  department: { type: Schema.Types.ObjectId, ref: 'Department' }
});
module.exports = mongoose.model('Doctor', doctorSchema);`,
      },
      {
        name: "Patient",
        fields: ["name: String", "age: Number", "gender: String", "contact: String", "admittedOn: Date", "doctor: ObjectId -> Doctor"],
        code: `const patientSchema = new Schema({
  name: String,
  age: Number,
  gender: String,
  contact: String,
  admittedOn: Date,
  doctor: { type: Schema.Types.ObjectId, ref: 'Doctor' }
});
module.exports = mongoose.model('Patient', patientSchema);`,
      },
      {
        name: "Appointment",
        fields: ["patient: ObjectId -> Patient", "doctor: ObjectId -> Doctor", "date: Date", "status: String"],
        code: `const appointmentSchema = new Schema({
  patient: { type: Schema.Types.ObjectId, ref: 'Patient' },
  doctor: { type: Schema.Types.ObjectId, ref: 'Doctor' },
  date: Date,
  status: { type: String, default: 'scheduled' }
});
module.exports = mongoose.model('Appointment', appointmentSchema);`,
      },
      {
        name: "Department",
        fields: ["name: String", "location: String"],
        code: `const departmentSchema = new Schema({
  name: String,
  location: String
});
module.exports = mongoose.model('Department', departmentSchema);`,
      },
    ],
  },

  // 2️⃣ College Management System
  {
    id: "college",
    title: "College Management System",
    description: "Manages students, teachers, courses, and enrollments.",
    entities: [
      {
        name: "Student",
        fields: ["name: String", "rollNo: String", "email: String", "course: ObjectId -> Course"],
        code: `const studentSchema = new Schema({
  name: String,
  rollNo: String,
  email: String,
  course: { type: Schema.Types.ObjectId, ref: 'Course' }
});
module.exports = mongoose.model('Student', studentSchema);`,
      },
      {
        name: "Teacher",
        fields: ["name: String", "email: String", "subject: String"],
        code: `const teacherSchema = new Schema({
  name: String,
  email: String,
  subject: String
});
module.exports = mongoose.model('Teacher', teacherSchema);`,
      },
      {
        name: "Course",
        fields: ["title: String", "credits: Number", "teacher: ObjectId -> Teacher"],
        code: `const courseSchema = new Schema({
  title: String,
  credits: Number,
  teacher: { type: Schema.Types.ObjectId, ref: 'Teacher' }
});
module.exports = mongoose.model('Course', courseSchema);`,
      },
      {
        name: "Enrollment",
        fields: ["student: ObjectId -> Student", "course: ObjectId -> Course", "grade: String"],
        code: `const enrollmentSchema = new Schema({
  student: { type: Schema.Types.ObjectId, ref: 'Student' },
  course: { type: Schema.Types.ObjectId, ref: 'Course' },
  grade: String
});
module.exports = mongoose.model('Enrollment', enrollmentSchema);`,
      },
    ],
  },

  // 3️⃣ E-commerce Management System
  {
    id: "ecommerce",
    title: "E-commerce Management System",
    description: "Handles products, customers, orders, and payments.",
    entities: [
      {
        name: "Product",
        fields: ["name: String", "price: Number", "stock: Number", "category: String"],
        code: `const productSchema = new Schema({
  name: String,
  price: Number,
  stock: Number,
  category: String
});
module.exports = mongoose.model('Product', productSchema);`,
      },
      {
        name: "Customer",
        fields: ["name: String", "email: String", "address: String"],
        code: `const customerSchema = new Schema({
  name: String,
  email: String,
  address: String
});
module.exports = mongoose.model('Customer', customerSchema);`,
      },
      {
        name: "Order",
        fields: ["customer: ObjectId -> Customer", "products: [ObjectId -> Product]", "total: Number", "status: String"],
        code: `const orderSchema = new Schema({
  customer: { type: Schema.Types.ObjectId, ref: 'Customer' },
  products: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
  total: Number,
  status: { type: String, default: 'pending' }
});
module.exports = mongoose.model('Order', orderSchema);`,
      },
      {
        name: "Payment",
        fields: ["order: ObjectId -> Order", "amount: Number", "method: String", "date: Date"],
        code: `const paymentSchema = new Schema({
  order: { type: Schema.Types.ObjectId, ref: 'Order' },
  amount: Number,
  method: String,
  date: Date
});
module.exports = mongoose.model('Payment', paymentSchema);`,
      },
    ],
  },

  // 4️⃣ Blogging Management System
  {
    id: "blogging",
    title: "Blogging Management System",
    description: "Manages posts, authors, categories, and comments.",
    entities: [
      {
        name: "Author",
        fields: ["name: String", "email: String", "bio: String"],
        code: `const authorSchema = new Schema({
  name: String,
  email: String,
  bio: String
});
module.exports = mongoose.model('Author', authorSchema);`,
      },
      {
        name: "Post",
        fields: ["title: String", "content: String", "author: ObjectId -> Author", "category: ObjectId -> Category", "createdAt: Date"],
        code: `const postSchema = new Schema({
  title: String,
  content: String,
  author: { type: Schema.Types.ObjectId, ref: 'Author' },
  category: { type: Schema.Types.ObjectId, ref: 'Category' },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Post', postSchema);`,
      },
      {
        name: "Category",
        fields: ["name: String", "description: String"],
        code: `const categorySchema = new Schema({
  name: String,
  description: String
});
module.exports = mongoose.model('Category', categorySchema);`,
      },
      {
        name: "Comment",
        fields: ["post: ObjectId -> Post", "author: String", "content: String", "createdAt: Date"],
        code: `const commentSchema = new Schema({
  post: { type: Schema.Types.ObjectId, ref: 'Post' },
  author: String,
  content: String,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Comment', commentSchema);`,
      },
    ],
  },

  // 5️⃣ Event Management System
  {
    id: "event",
    title: "Event Management System",
    description: "Handles events, attendees, tickets, and venues.",
    entities: [
      {
        name: "Event",
        fields: ["title: String", "date: Date", "venue: ObjectId -> Venue", "organizer: String"],
        code: `const eventSchema = new Schema({
  title: String,
  date: Date,
  venue: { type: Schema.Types.ObjectId, ref: 'Venue' },
  organizer: String
});
module.exports = mongoose.model('Event', eventSchema);`,
      },
      {
        name: "Venue",
        fields: ["name: String", "location: String", "capacity: Number"],
        code: `const venueSchema = new Schema({
  name: String,
  location: String,
  capacity: Number
});
module.exports = mongoose.model('Venue', venueSchema);`,
      },
      {
        name: "Attendee",
        fields: ["name: String", "email: String", "ticket: ObjectId -> Ticket"],
        code: `const attendeeSchema = new Schema({
  name: String,
  email: String,
  ticket: { type: Schema.Types.ObjectId, ref: 'Ticket' }
});
module.exports = mongoose.model('Attendee', attendeeSchema);`,
      },
      {
        name: "Ticket",
        fields: ["event: ObjectId -> Event", "price: Number", "seat: String"],
        code: `const ticketSchema = new Schema({
  event: { type: Schema.Types.ObjectId, ref: 'Event' },
  price: Number,
  seat: String
});
module.exports = mongoose.model('Ticket', ticketSchema);`,
      },
    ],
  },

  // 6️⃣ Human Resource Management System
  {
    id: "hrm",
    title: "Human Resource Management System",
    description: "Tracks employees, departments, attendance, and payroll.",
    entities: [
      {
        name: "Employee",
        fields: ["name: String", "email: String", "designation: String", "department: ObjectId -> Department"],
        code: `const employeeSchema = new Schema({
  name: String,
  email: String,
  designation: String,
  department: { type: Schema.Types.ObjectId, ref: 'Department' }
});
module.exports = mongoose.model('Employee', employeeSchema);`,
      },
      {
        name: "Department",
        fields: ["name: String", "location: String"],
        code: `const departmentSchema = new Schema({
  name: String,
  location: String
});
module.exports = mongoose.model('Department', departmentSchema);`,
      },
      {
        name: "Attendance",
        fields: ["employee: ObjectId -> Employee", "date: Date", "status: String"],
        code: `const attendanceSchema = new Schema({
  employee: { type: Schema.Types.ObjectId, ref: 'Employee' },
  date: Date,
  status: String
});
module.exports = mongoose.model('Attendance', attendanceSchema);`,
      },
      {
        name: "Payroll",
        fields: ["employee: ObjectId -> Employee", "basicPay: Number", "bonus: Number", "month: String"],
        code: `const payrollSchema = new Schema({
  employee: { type: Schema.Types.ObjectId, ref: 'Employee' },
  basicPay: Number,
  bonus: Number,
  month: String
});
module.exports = mongoose.model('Payroll', payrollSchema);`,
      },
    ],
  },

  // 7️⃣ Library Management System
  {
    id: "library",
    title: "Library Management System",
    description: "Books, Authors, Members, and Loans.",
    entities: [
      {
        name: "Book",
        fields: ["title: String", "author: ObjectId -> Author", "category: ObjectId -> Category", "isbn: String", "copies: Number"],
        code: `const bookSchema = new Schema({
  title: String,
  author: { type: Schema.Types.ObjectId, ref: 'Author' },
  category: { type: Schema.Types.ObjectId, ref: 'Category' },
  isbn: String,
  copies: Number
});
module.exports = mongoose.model('Book', bookSchema);`,
      },
      {
        name: "Author",
        fields: ["name: String", "bio: String", "dob: Date"],
        code: `const authorSchema = new Schema({
  name: String,
  bio: String,
  dob: Date
});
module.exports = mongoose.model('Author', authorSchema);`,
      },
      {
        name: "Member",
        fields: ["name: String", "email: String", "membershipDate: Date"],
        code: `const memberSchema = new Schema({
  name: String,
  email: String,
  membershipDate: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Member', memberSchema);`,
      },
      {
        name: "Loan",
        fields: ["book: ObjectId -> Book", "member: ObjectId -> Member", "borrowDate: Date", "returnDate: Date", "status: borrowed/returned"],
        code: `const loanSchema = new Schema({
  book: { type: Schema.Types.ObjectId, ref: 'Book' },
  member: { type: Schema.Types.ObjectId, ref: 'Member' },
  borrowDate: { type: Date, default: Date.now },
  returnDate: Date,
  status: { type: String, default: 'borrowed' }
});
module.exports = mongoose.model('Loan', loanSchema);`,
      },
    ],
  },

  // 8️⃣ Inventory Management System
  {
    id: "inventory",
    title: "Inventory Management System",
    description: "Products, Warehouses, Stock entries.",
    entities: [
      {
        name: "Product",
        fields: ["name: String", "sku: String", "category: String", "price: Number"],
        code: `const productSchema = new Schema({
  name: String,
  sku: String,
  category: String,
  price: Number
});
module.exports = mongoose.model('Product', productSchema);`,
      },
      {
        name: "Warehouse",
        fields: ["name: String", "location: String", "capacity: Number"],
        code: `const warehouseSchema = new Schema({
  name: String,
  location: String,
  capacity: Number
});
module.exports = mongoose.model('Warehouse', warehouseSchema);`,
      },
      {
        name: "Stock",
        fields: ["product: ObjectId -> Product", "warehouse: ObjectId -> Warehouse", "quantity: Number"],
        code: `const stockSchema = new Schema({
  product: { type: Schema.Types.ObjectId, ref: 'Product' },
  warehouse: { type: Schema.Types.ObjectId, ref: 'Warehouse' },
  quantity: Number
});
module.exports = mongoose.model('Stock', stockSchema);`,
      },
    ],
  },

  // 9️⃣ Restaurant Management System
  {
    id: "restaurant",
    title: "Restaurant Management System",
    description: "Menus, Orders, Tables, Customers.",
    entities: [
      {
        name: "MenuItem",
        fields: ["name: String", "price: Number", "category: String"],
        code: `const menuItemSchema = new Schema({
  name: String,
  price: Number,
  category: String
});
module.exports = mongoose.model('MenuItem', menuItemSchema);`,
      },
      {
        name: "Order",
        fields: ["items: [ObjectId -> MenuItem]", "customer: String", "table: ObjectId -> Table", "total: Number", "status: String"],
        code: `const orderSchema = new Schema({
  items: [{ type: Schema.Types.ObjectId, ref: 'MenuItem' }],
  customer: String,
  table: { type: Schema.Types.ObjectId, ref: 'Table' },
  total: Number,
  status: { type: String, default: 'pending' }
});
module.exports = mongoose.model('Order', orderSchema);`,
      },
      {
        name: "Table",
        fields: ["number: Number", "capacity: Number"],
        code: `const tableSchema = new Schema({
  number: Number,
  capacity: Number
});
module.exports = mongoose.model('Table', tableSchema);`,
      },
    ],
  },

  // 10️⃣ Ticket Booking System
  {
    id: "ticket",
    title: "Ticket Booking System",
    description: "Events, Users, Bookings, Payments.",
    entities: [
      {
        name: "Event",
        fields: ["name: String", "date: Date", "venue: String"],
        code: `const eventSchema = new Schema({
  name: String,
  date: Date,
  venue: String
});
module.exports = mongoose.model('Event', eventSchema);`,
      },
      {
        name: "User",
        fields: ["name: String", "email: String"],
        code: `const userSchema = new Schema({
  name: String,
  email: String
});
module.exports = mongoose.model('User', userSchema);`,
      },
      {
        name: "Booking",
        fields: ["user: ObjectId -> User", "event: ObjectId -> Event", "seats: Number", "status: String"],
        code: `const bookingSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User' },
  event: { type: Schema.Types.ObjectId, ref: 'Event' },
  seats: Number,
  status: { type: String, default: 'confirmed' }
});
module.exports = mongoose.model('Booking', bookingSchema);`,
      },
    ],
  },

  // 11️⃣ Fleet Management System
  {
    id: "fleet",
    title: "Fleet Management System",
    description: "Vehicles, Drivers, Routes, Trips.",
    entities: [
      {
        name: "Vehicle",
        fields: ["plateNumber: String", "model: String", "capacity: Number"],
        code: `const vehicleSchema = new Schema({
  plateNumber: String,
  model: String,
  capacity: Number
});
module.exports = mongoose.model('Vehicle', vehicleSchema);`,
      },
      {
        name: "Driver",
        fields: ["name: String", "licenseNo: String"],
        code: `const driverSchema = new Schema({
  name: String,
  licenseNo: String
});
module.exports = mongoose.model('Driver', driverSchema);`,
      },
      {
        name: "Route",
        fields: ["startLocation: String", "endLocation: String", "distance: Number"],
        code: `const routeSchema = new Schema({
  startLocation: String,
  endLocation: String,
  distance: Number
});
module.exports = mongoose.model('Route', routeSchema);`,
      },
      {
        name: "Trip",
        fields: ["vehicle: ObjectId -> Vehicle", "driver: ObjectId -> Driver", "route: ObjectId -> Route", "date: Date", "status: String"],
        code: `const tripSchema = new Schema({
  vehicle: { type: Schema.Types.ObjectId, ref: 'Vehicle' },
  driver: { type: Schema.Types.ObjectId, ref: 'Driver' },
  route: { type: Schema.Types.ObjectId, ref: 'Route' },
  date: Date,
  status: { type: String, default: 'scheduled' }
});
module.exports = mongoose.model('Trip', tripSchema);`,
      },
    ],
  },
];

// ----------------- Components -----------------
function Navbar({ title, darkMode, setDarkMode }) {
  return (
    <header className={`w-full shadow-sm sticky top-0 z-50 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{title}</h1>
        <div className="flex items-center gap-4">
          <nav className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Schema Library — {systems.length} Systems
          </nav>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-2 py-1 border rounded ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-100 text-gray-900 border-gray-300'}`}
          >
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </div>
    </header>
  );
}

function SystemTabs({ systems, activeId, onChange, darkMode }) {
  return (
    <div className="flex gap-2 flex-wrap mb-4">
      {systems.map((s) => (
        <button
          key={s.id}
          onClick={() => onChange(s.id)}
          className={`px-3 py-1 rounded-md text-sm border transition-colors duration-200
            ${activeId === s.id
              ? darkMode ? "bg-gray-800 text-white border-gray-700" : "bg-gray-900 text-white border-gray-900"
              : darkMode ? "bg-gray-700 text-gray-200 border-gray-600 hover:bg-gray-600" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
        >
          {s.title}
        </button>
      ))}
    </div>
  );
}

function SchemaCard({ entity, darkMode }) {
  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(entity.code);
      alert("Code copied to clipboard ✅");
    } catch (e) {
      alert("Failed to copy — try selecting manually");
    }
  };

  return (
    <div className={`border rounded-lg p-4 shadow-sm transition-shadow duration-200 ${darkMode ? 'bg-gray-800 border-gray-700 hover:shadow-lg' : 'bg-white hover:shadow-lg'}`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className={`text-lg font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{entity.name}</h3>
          <p className={`text-xs mt-1 ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>Fields: {entity.fields.join(", ")}</p>
        </div>
        <button
          onClick={copyCode}
          className={`text-sm px-2 py-1 border rounded-md ${darkMode ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'}`}
        >
          Copy
        </button>
      </div>
      <CodeBlock code={entity.code} darkMode={darkMode} />
    </div>
  );
}

function CodeBlock({ code, darkMode }) {
  return (
    <pre className={`overflow-x-auto p-3 rounded text-sm font-mono whitespace-pre-wrap break-all ${darkMode ? 'bg-gray-900 text-gray-200' : 'bg-gray-50 text-gray-800'}`}>
      <code>{code}</code>
    </pre>
  );
}

// ----------------- Main App -----------------
export default function App() {
  const [activeSystemId, setActiveSystemId] = useState(systems[0].id);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const activeSystem = systems.find((s) => s.id === activeSystemId);

  const filteredEntities = activeSystem.entities.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.fields.some(f => f.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className={darkMode ? "min-h-screen bg-gray-900 text-gray-200" : "min-h-screen bg-gray-100 text-gray-900"}>
      <Navbar title="Schema Library" darkMode={darkMode} setDarkMode={setDarkMode} />
      <main className="max-w-6xl mx-auto p-4">
        <SystemTabs systems={systems} activeId={activeSystemId} onChange={setActiveSystemId} darkMode={darkMode} />

        <section className="mb-6">
          <h2 className={`text-2xl font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{activeSystem.title}</h2>
          <p className={`text-sm mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{activeSystem.description}</p>

          <input
            type="text"
            placeholder="Search entity or field..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`w-full mb-4 p-2 rounded border focus:outline-none ${darkMode ? 'bg-gray-800 border-gray-700 text-gray-200 placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'}`}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredEntities.map((e) => (
              <SchemaCard key={e.name} entity={e} darkMode={darkMode} />
            ))}
            {filteredEntities.length === 0 && <p className="col-span-2 text-center text-gray-500">No matching entities found.</p>}
          </div>
        </section>
      </main>
      <Footer darkMode={darkMode} />

    </div>
  );
}
