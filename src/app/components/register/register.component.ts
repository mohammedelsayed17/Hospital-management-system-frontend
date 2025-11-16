import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RegisterModel } from '../../interface/register-model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
    successMessage = '';
  errorMessage='';
  registerForm :FormGroup
  constructor(private authService: AuthService)
  {
    this.registerForm=new FormGroup({
      fullName:new FormControl('',[Validators.required]),
      email:new FormControl('',[Validators.required,Validators.email]),
      password:new FormControl('',[Validators.required]),
      role: new FormControl('',[Validators.required]),
      specialization:new FormControl(''),
      licenseNumber:new FormControl(''),
      gender:new FormControl(''),
      phone: new FormControl(''),
      address:new FormControl(''),
      NationalId:new FormControl('')
    })
  }
  onSubmit(){
    if(this.registerForm.valid){
    const model:RegisterModel=this.registerForm.value as RegisterModel
    this.authService.register(model).subscribe({
      next:()=>{
        this.successMessage='Registration successful!';
        this.registerForm.reset();
      },
      error:(error)=>{
        this.errorMessage=error.message;
      }

    })

    }
  }

}
