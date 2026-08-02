import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Proveedor } from '../interfaces/proveedor-inteface';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class ProveedoresService {
private apiUrl = environment.apiUrl;
private httpHeaders = new HttpHeaders({'Content-Type': 'application/json'});
  constructor(private http: HttpClient) {}

  getProveedores(){
    return this.http.get<Proveedor[]>(`${this.apiUrl}/api/proveedores`);
  }
  
  getProveedorByid(id:string):Observable<Proveedor>{
    return this.http.get<Proveedor>(`${this.apiUrl}/api/proveedores/${id}`);
  }

  createProveedor(data:Proveedor){
    return this.http.post(`${this.apiUrl}/api/proveedores`, data, { headers: this.httpHeaders });
  }

  updateProveedor(id:string, data:Proveedor): Observable<Proveedor>{
  
    return this.http.put<Proveedor>(`${this.apiUrl}/api/proveedores/${id}`, data, { headers: this.httpHeaders });
  }

  deleteProveedor(id:string){
    return this.http.delete(`${this.apiUrl}/api/proveedores/${id}`);
  }
}