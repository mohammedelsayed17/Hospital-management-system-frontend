import { HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { inject } from "@angular/core";
import { AuthService } from "../services/auth.service";

export function tokeninterceptore (req:HttpRequest<any>,next:HttpHandlerFn){
    const authService=inject(AuthService);
    const token=authService.getToken();
    if(token){
        const colne=req.clone({
              setHeaders: { Authorization: `Bearer ${token}` }
        })
        return next(colne);
    }
     return next(req);

}