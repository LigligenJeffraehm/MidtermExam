import { Routes } from '@angular/router';
import { SupplyComponent } from './supply/supply.component';
import { EmployeesComponent } from './employees/employees.component';
import { EmployeeFormComponent } from './employee-form/employee-form.component';
import { RequestComponent } from './request/request.component';


export const routes: Routes = [
    {path:'supplies', component:SupplyComponent},
    {path:'employees', component:EmployeesComponent},
    {path:'time', component:EmployeeFormComponent},
    {path:'request', component:RequestComponent},
    {path: '', redirectTo:'home', pathMatch:'full'}
];
