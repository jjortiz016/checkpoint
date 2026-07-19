import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
@Injectable({
  providedIn: 'root',
})
export class ProveedoresService {
private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getProveedores(){
    return this.http.get(`${this.apiUrl}/api/proveedores`);
  }
  
  getProveedorByid(id:string){
    return this.http.get(`${this.apiUrl}/api/proveedore/${id}`);
  }

  createProveedor(data:any){
    return this.http.post(`${this.apiUrl}/api/proveedores`, data);
  }

  updateProveedor(id:string, data:any){
    return this.http.put(`${this.apiUrl}/api/proveedores/${id}`, data);
  }

  deleteProveedor(id:string){
    return this.http.delete(`${this.apiUrl}/api/proveedores/${id}`);
  }
}