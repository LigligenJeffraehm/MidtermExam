import { Component , inject} from '@angular/core';
import { EmplooyesService } from '../emplooyes.service';

@Component({
  selector: 'app-request',
  imports: [],
  templateUrl: './request.component.html',
  styleUrl: './request.component.css'
})
export class RequestComponent {
  menuService = inject(EmplooyesService);
}
