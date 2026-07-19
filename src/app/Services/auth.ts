import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  apiUrl = 'http://localhost:3000/users';
  signup(user:any){
  return this.http.post(
    this.apiUrl,
    user
  );
}
login(email:string){

  return this.http.get(

    `${this.apiUrl}?email=${email}`

  );

}

}