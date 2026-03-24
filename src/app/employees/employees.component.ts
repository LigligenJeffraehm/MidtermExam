import { Component, inject } from '@angular/core';
import { EmplooyesService } from '../emplooyes.service';

@Component({
  selector: 'app-employees',
  //imports: [EmplooyesService],
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.css'
})
export class EmployeesComponent {
  emplooyes= inject(EmplooyesService);
}
