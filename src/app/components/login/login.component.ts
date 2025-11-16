import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators,ReactiveFormsModule } from '@angular/forms';
import { LoginModel } from '../../interface/login-model';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  errorMessage=''
  loginForm :FormGroup
constructor(private fb:FormBuilder, private _Auth:AuthService, private route:Router){
  this.loginForm=this.fb.group({
    email:['',[Validators.required,Validators.email]],
    password:['',[Validators.required]]
  })
}
onsubmit(){
  if(this.loginForm.valid){
      const model:LoginModel=this.loginForm.value as LoginModel
      this._Auth.login(model).subscribe({
        next:(res:any)=>{
          this._Auth.savetoken(res.token);
          const role=res.role
          alert('Login Success')
          switch(role){
            case 'Admin':
              this.route.navigateByUrl('admin')
              break;
            case 'Patian':
              this.route.navigateByUrl('patian')
              break;
              case 'Doctor':
              this.route.navigateByUrl('doctor-dashboard')
              break;
          }
        },
        error:err=>{
          if(err.status===401){
            this.route.navigateByUrl('/Register');
             alert('Email not found. Please register first.');

          }
          else{
          this.errorMessage = 'Invalid credentials';
        }

        }

      })

  }

}
}
