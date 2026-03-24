import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import{FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import { EmployeeServiceService } from '../employee-service.service';

@Component({
  selector: 'app-employee-form',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.css'
})
export class EmployeeFormComponent {
  private formBuilder = inject(FormBuilder);
  employeeService = inject(EmployeeServiceService);

  employeeForm = this.formBuilder.nonNullable.group({
    name:['', Validators.required],
    time:['', Validators.required],
  });

  onSubmit(){
    if(this.employeeForm.valid){
      this.employeeService.saveEmployee(this.employeeForm.getRawValue()).subscribe(() => {
        this.employeeService.fetchEmployee();
        this.employeeForm.reset();
        console.log("Timed-in successfully!")
      })
    }
  }
}