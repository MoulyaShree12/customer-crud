import { Component } from '@angular/core';
import { CustomerServiceService } from '../../services/customer-service.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-customer-form',
  imports: [FormsModule],
  templateUrl: './customer-form.component.html',
  styleUrl: './customer-form.component.css'
})
export class CustomerFormComponent {
 customer={custName:'',custAddress:'',custContact:'',custImage:''};

constructor(private customerservice:CustomerServiceService){

}
  saveCustomer():void{
    this.customerservice.create(this.customer).subscribe(()=>
    {
      alert('Customer added')
      this.customer={custName:'',custAddress:'',custContact:'',custImage:''};
    }
    )
  }
}