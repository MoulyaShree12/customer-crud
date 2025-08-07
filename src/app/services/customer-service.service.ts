import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomerServiceService {

  private url="http://localhost:8085/all"
  constructor(private http:HttpClient)
   {



   }

   getCustomer():Observable<any> {
    return this.http.get(this.url);
   }

   getById(number:number):Observable<any> {
      return this.http.get(`${this.url}/find/${number}`);
   }

   create(customer:any) :Observable<any>{
    return this.http.post(`${this.url}/add`,customer);
   }

   update(number:number,customer:any):Observable<any>{
    return this.http.put(`${this.url}/update/${number}`,customer);
   }
   delete(number:number):Observable<any>{
    return this.http.delete(`${this.url}/delete/${number}`);
  }
}
