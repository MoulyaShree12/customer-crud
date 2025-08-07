import { Component } from '@angular/core';
import { CustomerServiceService } from '../../services/customer-service.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-customer-list',
  imports: [CommonModule],
  templateUrl: './customer-list.component.html',
  styleUrl: './customer-list.component.css'
})
export class CustomerListComponent {

  customer:any[]=[]
  constructor(private customerServiceService:CustomerServiceService){

  }

  ngOnInit():void {
    this.loadcustomerdata()
  }
  loadcustomerdata():void{
this.customerServiceService.getCustomer().subscribe(data=>this.customer=data)
}
 deletecustomer(number:number): void{
    this.customerServiceService.delete(number).subscribe(()=>this.loadcustomerdata())
  }
}


