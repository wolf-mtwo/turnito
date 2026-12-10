interface TemplateService {
  name: string;
  specialty: string; // specialty name, linked on load
  duration: number; // minutes
  price: number; // Bs
}

interface TemplatePerson {
  name: string;
  phone?: string;
  email?: string;
}

interface BusinessTemplate {
  key: string;
  title: string;
  description: string;
  specialties: string[];
  services: TemplateService[];
  collaborators: TemplatePerson[];
  clients: TemplatePerson[];
}

// same sample clients for every business
const SAMPLE_CLIENTS: TemplatePerson[] = [
  { name: 'María López', phone: '59170000001', email: 'maria.lopez@example.com' },
  { name: 'Juan Pérez', phone: '59170000002', email: 'juan.perez@example.com' },
];

const BUSINESS_TEMPLATES: BusinessTemplate[] = [
  {
    key: 'medicine',
    title: 'Medicina',
    description: 'Consultorio médico con medicina general, pediatría y cardiología.',
    specialties: ['Medicina general', 'Pediatría', 'Cardiología'],
    services: [
      { name: 'Consulta general', specialty: 'Medicina general', duration: 30, price: 150 },
      { name: 'Control de presión', specialty: 'Medicina general', duration: 15, price: 80 },
      { name: 'Certificado médico', specialty: 'Medicina general', duration: 20, price: 100 },
      { name: 'Consulta pediátrica', specialty: 'Pediatría', duration: 30, price: 180 },
      { name: 'Control de niño sano', specialty: 'Pediatría', duration: 30, price: 150 },
      { name: 'Consulta cardiológica', specialty: 'Cardiología', duration: 40, price: 300 },
      { name: 'Electrocardiograma', specialty: 'Cardiología', duration: 30, price: 250 },
    ],
    collaborators: [
      { name: 'Dra. Ana Rojas', phone: '59171000001' },
      { name: 'Dr. Carlos Mendoza', phone: '59171000002' },
    ],
    clients: SAMPLE_CLIENTS,
  },
  {
    key: 'ophthalmology',
    title: 'Oftalmología',
    description: 'Clínica de ojos con consultas oftalmológicas y optometría.',
    specialties: ['Oftalmología general', 'Optometría'],
    services: [
      { name: 'Consulta oftalmológica', specialty: 'Oftalmología general', duration: 30, price: 200 },
      { name: 'Fondo de ojo', specialty: 'Oftalmología general', duration: 20, price: 150 },
      { name: 'Medición de presión ocular', specialty: 'Oftalmología general', duration: 15, price: 100 },
      { name: 'Examen de la vista', specialty: 'Optometría', duration: 30, price: 120 },
      { name: 'Adaptación de lentes de contacto', specialty: 'Optometría', duration: 40, price: 180 },
    ],
    collaborators: [
      { name: 'Dra. Lucía Vargas', phone: '59172000001' },
      { name: 'Lic. Jorge Salazar', phone: '59172000002' },
    ],
    clients: SAMPLE_CLIENTS,
  },
  {
    key: 'dentist',
    title: 'Odontología',
    description: 'Consultorio dental con odontología general, ortodoncia y endodoncia.',
    specialties: ['Odontología general', 'Ortodoncia', 'Endodoncia'],
    services: [
      { name: 'Consulta y diagnóstico', specialty: 'Odontología general', duration: 30, price: 100 },
      { name: 'Limpieza dental', specialty: 'Odontología general', duration: 45, price: 200 },
      { name: 'Curación con resina', specialty: 'Odontología general', duration: 45, price: 250 },
      { name: 'Extracción simple', specialty: 'Odontología general', duration: 30, price: 200 },
      { name: 'Instalación de brackets', specialty: 'Ortodoncia', duration: 90, price: 2500 },
      { name: 'Control de brackets', specialty: 'Ortodoncia', duration: 30, price: 150 },
      { name: 'Tratamiento de conducto', specialty: 'Endodoncia', duration: 90, price: 900 },
    ],
    collaborators: [
      { name: 'Dr. Martín Flores', phone: '59173000001' },
      { name: 'Dra. Paola Gutiérrez', phone: '59173000002' },
    ],
    clients: SAMPLE_CLIENTS,
  },
  {
    key: 'tattoo',
    title: 'Tatuajes',
    description: 'Estudio de tatuajes y piercing.',
    specialties: ['Tatuaje', 'Piercing'],
    services: [
      { name: 'Tatuaje pequeño', specialty: 'Tatuaje', duration: 60, price: 300 },
      { name: 'Tatuaje mediano', specialty: 'Tatuaje', duration: 120, price: 700 },
      { name: 'Sesión de tatuaje grande', specialty: 'Tatuaje', duration: 240, price: 1500 },
      { name: 'Retoque', specialty: 'Tatuaje', duration: 45, price: 150 },
      { name: 'Piercing de oreja', specialty: 'Piercing', duration: 20, price: 100 },
      { name: 'Piercing de nariz', specialty: 'Piercing', duration: 20, price: 120 },
    ],
    collaborators: [
      { name: 'Diego Ríos', phone: '59174000001' },
      { name: 'Valeria Suárez', phone: '59174000002' },
    ],
    clients: SAMPLE_CLIENTS,
  },
];

export { BUSINESS_TEMPLATES };
export type { BusinessTemplate, TemplateService, TemplatePerson };
