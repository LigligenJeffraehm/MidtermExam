import { Injectable,signal, computed } from '@angular/core';

@Injectable({providedIn: 'root'})
export class EmplooyesService {

  finance = signal([
    {name:'Marcus Thorne', position:'Chief Financial Officer', description:'Focuses on high-level BudgetPlan approvals and fiscalstrategy' },
    {name:'Elena Rodriguez', position:'Senior Auditor', description:'Responsible for verifying GeneralLedgerEntry accuracy and tax compliance' },
    {name:'Sarah Jenkins', position:'Accounts Payable Clerk', description:'Manages the lifecycle of Invoice processing and vendor payments' },
    {name:'David Wu', position:'Payroll Specialist', description:'Oversees ExpenseReport reimbursements and salary distributions.' },
    {name:'Linda Howe', position:'Tax Consultant', description:'Updates the TaxRegulation entity data based on new government legislation' },
  ]);
  development = signal([
    {name:'Aisha Khan', position:'System Architect', description:'Defines the structure of DeploymentEnvironment and overall systemscalability.'},
    {name:'Leo Vance ', position:'Lead Developer', description:'Manages SprintTicket assignments and conducts high-levelCodeReview.'},
    {name:'Jordan Smith', position:'Frontend Engineer', description:' Focuses on UI/UX components and RepositorySnippet documentation.'},
    {name:'Mei Lin', position:'DevOps Engineer', description:'Maintains the FeatureFlag service and CI/CD pipelines.'},
    {name:'Kevin Park', position:'QA Automator', description:'Writes test suites for every new feature defined in a SprintTicket.'},
  ]);
  relations = signal([
    {name:'Robert Blake', position:'Head of Customer Success', description:'Analyzes FeedbackSurvey trends to reduce churn rates'},
    {name:'Samantha Reed', position:'Account Manager', description:'Maintains long-term CustomerProfile relationships for enterprise clients.'},
    {name:'Oscar Mendez', position:'Support Tier 2', description:'Handles complex SupportTicket escalations that require technical intervention.'},
    {name:'Chloe Foster ', position:'Sales Representative', description:'Converts a SalesLead into an active customer through the InteractionLog.'},
    {name:'Tina Nguyen', position:'Customer Experience Analyst', description:' Uses InteractionLog data to identify pain points in the user journey.'},
  ]);
  resource = signal ([
    {name:'Dr. Aris Thorne', position:'HR Director', description:'Oversees the PerformanceReview cycle and organizational culture.'},
    {name:'James Wilson', position:'Talent Acquisition Lead', description:'Creates and manages JobPost entities and coordinates interviews.'},
    {name:'Maria Santos', position:'Employee Relations Specialist', description:'Mediates disputes and manages the EmployeeRecord database.'},
    {name:'Tom Baker', position:'Training & Development Coordinator', description:'Designs and assigns TrainingModule content to new hires.'},
    {name:'Nina Ricci', position:'Benefits Administrator', description:'Approves or denies LeaveRequest submissions based on company policy.'},
  ])

  item = signal([
  {id:'OFF-001', name:'Mechanical Pencil (0.5mm)', brand:'Pentel', type:'Stationery'},
  {id:'OFF-002', name:'Noise-Canceling Headphones', brand:'Sony', type:'Electronics'},
  {id:'OFF-003', name:'Ergonomic Mesh Chair', brand:'Herman Miller', type:'Furniture'},
  {id:'OFF-004', name:'Dual Monitor Stand', brand:'Fully', type:'Furniture'},
  {id:'OFF-005', name:'Whiteboard Markers (4-pack) ', brand:'Expo', type:'Stationery'},
  {id:'OFF-007', name:'Sticky Notes (3x3)', brand:'Post-it', type:'Stationery'},
  {id:'OFF-008', name:'Mechanical Keyboard (Blue Switches)', brand:'Keychron', type:'Electronics'},
  {id:'OFF-009', name:'Heavy-Duty Stapler', brand:'Swingline', type:'Stationery'},
  {id:'OFF-010', name:'Electric Standing Desk', brand:'Jarvis', type:'Furniture'},
  {id:'OFF-011', name:'USB-C Multiport Adapter', brand:'Anker', type:'Electronics'},
  {id:'OFF-012', name:'Coffee Pods (Dark Roast', brand:'Nespresso', type:'Breakroom'},
  {id:'OFF-013', name:'Privacy Screen Filter', brand:'3M ', type:'Electronics'},
  {id:'OFF-014', name:'Expanding File Folder', brand:'Smead', type:'Stationery'},
  {id:'OFF-015', name:'Bamboo Desktop Organizer', brand:'Safco', type:'Furniture'},

])

private cartItems = signal<any[]>([]);
  cart = this.cartItems.asReadonly();


  addToCart(product:any){
    this.cartItems.update(current => [...current, product]);
  }

  clearCart(){
    this.cartItems.set([]);
  }

  sumItems = computed(() =>
    this.cartItems().reduce((sum) => sum, 0));
}
