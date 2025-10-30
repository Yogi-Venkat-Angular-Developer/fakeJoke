import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class JokesService {

  constructor(private http : HttpClient) { }

  getData(){
    return this.http.get('https://api.sampleapis.com/jokes/goodJokes');
  }

  getData1(){
    return this.http.get(`https://api.sampleapis.com/csscolornames/colors`)
  }
}
