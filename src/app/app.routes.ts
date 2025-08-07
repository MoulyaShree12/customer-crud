import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { CustomerListComponent } from './components/customer-list/customer-list.component';
import { CustomerFormComponent } from './components/customer-form/customer-form.component';

export const routes: Routes = [
    {path:'',component:CustomerListComponent},
    {path:'add',component:CustomerFormComponent}
];

@NgModule(
    {
        imports:[RouterModule.forRoot(routes)],
        exports:[RouterModule]
    }
)
export class AppRoutingModule{}