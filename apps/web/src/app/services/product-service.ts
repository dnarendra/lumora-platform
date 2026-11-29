import {
  HttpClient,
  HttpErrorResponse,
  HttpHeaders
} from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { catchError, map,  throwError } from "rxjs";
import { environment } from "src/environments/environment";
import { ProductList } from "../interface";

@Service()
export class ProductService {
  private readonly apiUrl = environment.apiUrl;
  private readonly httpClient = inject(HttpClient);

  getAllListProducts() {
    const httpHeaders = new HttpHeaders();
    httpHeaders.append("Content-Type", "application/json");
    return this.httpClient
      .get<ProductList>(`${this.apiUrl}/products`, { headers: httpHeaders })
      .pipe(
        map((response) => response),
        catchError((err) => this.handleError(err)),
      );
  }
  getAllCategories() {
    const httpHeaders = new HttpHeaders();
    httpHeaders.append("Content-Type", "application/json");
    return this.httpClient
      .get(`${this.apiUrl}/categories`, { headers: httpHeaders })
      .pipe(
        map((response) => response),
        catchError(this.handleError),
      );
  }
  getWattageList() {
    const httpHeaders = new HttpHeaders();
    httpHeaders.append("Content-Type", "application/json");
    return this.httpClient
      .get(`${this.apiUrl}/wattage`, { headers: httpHeaders })
      .pipe(
        map((response) => response),
        catchError(this.handleError),
      );
  }
  getColorTemperatureList() {
    const httpHeaders = new HttpHeaders();
    httpHeaders.append("Content-Type", "application/json");
    return this.httpClient
      .get(`${this.apiUrl}/colorTemperature`, { headers: httpHeaders })
      .pipe(
        map((response) => response),
        catchError(this.handleError),
      );
  }
  getApplications() {
    const httpHeaders = new HttpHeaders();
    httpHeaders.append("Content-Type", "application/json");
    return this.httpClient.get(`${this.apiUrl}/applications`,{headers:httpHeaders})
      .pipe(
        map(response=>response),
        catchError(this.handleError)
      )
  }
  private handleError(error: Error) {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 401) {
        return throwError(() => new Error("Invalid email or password"));
      } else if (error.status === 403) {
        return throwError(() => new Error("Access forbidden"));
      } else if (error.status >= 500) {
        return throwError(
          () => new Error("Server error occurred. Please try again later."),
        );
      }
    }
    return throwError(() => new Error("Server Error Occurred."));
  }
}
