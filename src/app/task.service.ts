import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { tap, catchError, map } from 'rxjs/operators';
import { environment } from '../environments/environment';
const url = `${environment.baseUrl}api/`;
@Injectable({
  providedIn: 'root'
})
export class TaskService {
 httpOptions: any;

  constructor(
    private _httpClient: HttpClient
  ) {
    this.httpOptions = {
      headers: new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + sessionStorage.getItem("token") })
    };
 
  }


  getAllTasks() {

    const path = `${url}case-work/caseworkers/`;
    return this._httpClient.get(path, this.httpOptions)
      .pipe(map(data => data),
      );
  }
  getAllTaskById(taskId: any) {
    const path = `${url}case-work/caseworkers/?caseNumber=${taskId}`;

    return this._httpClient.get(path, this.httpOptions)
      .pipe(map(data => data),
      );
  }
  addTask(resource: any) {
    const path = `${url}case-work/caseworkers/`;

    return this._httpClient.post(path, JSON.stringify(resource), this.httpOptions)
      .pipe(map(data => data),
      );
  }

updateTask(resource: any,taskId:any ) {
    const path = `${url}case-work/caseworkers/?caseNumber=${taskId}`;

    return this._httpClient.put(path, JSON.stringify(resource), this.httpOptions)
      .pipe(map(data => data),
      );
  }
}
