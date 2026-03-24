import { Component , inject} from '@angular/core';
import { EmplooyesService } from '../emplooyes.service';

@Component({
  selector: 'app-supply',
  imports: [],
  templateUrl: './supply.component.html',
  styleUrl: './supply.component.css'
})
export class SupplyComponent {
  employeeService= inject(EmplooyesService);
}
