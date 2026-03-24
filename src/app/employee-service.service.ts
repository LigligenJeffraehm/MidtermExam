import { Injectable,signal,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class EmployeeServiceService {
  private http=inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/employee';
  employeeList = signal<any[]>([]);

  saveEmployee(data:any ){
  return this.http.post(this.apiUrl,data);
  }

  fetchEmployee(){
    this.http.get<any[]>(this.apiUrl).subscribe(data => this.employeeList.set(data));
  }

}
