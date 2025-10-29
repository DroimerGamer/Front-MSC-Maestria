import { Injectable, PipeTransform } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Origen } from 'src/app/shared/model/origen';
import { Paciente } from 'src/app/shared/model/paciente';
import { BehaviorSubject, Observable, of, Subject, debounceTime,delay, switchMap, tap, throwError } from 'rxjs';
import { SortColumn,SortDirection } from './table-pacientes/sortablepaciente.directive';
import { DecimalPipe } from '@angular/common';
import { catchError } from "rxjs/operators";
import { NumPred } from 'src/app/shared/model/num-pred';
import { NinosNinas } from 'src/app/shared/model/ninos-ninas';


interface SearchResult {
	pacientes: Paciente[];
	total: number;
}

const compare = (v1: string | number, v2: string | number) => (v1 < v2 ? -1 : v1 > v2 ? 1 : 0);

function sort(pacients: Paciente[], column: SortColumn, direction: string): Paciente[] {
	if (direction === '' || column === '') {
		return pacients;
	} else {
		return [...pacients].sort((a, b) => {
			const res = compare(a[column], b[column]);
			return direction === 'asc' ? res : -res;
		});
	}
}

interface State {
	page: number;
	pageSize: number;
	searchTerm: string;
	sortColumn: SortColumn;
	sortDirection: SortDirection;
}

function matches(paciente: Paciente, term: string, pipe: PipeTransform) {
	return (
    paciente.nombre.toLowerCase().includes(term.toLowerCase())
	);
}

@Injectable({
  providedIn: 'root'
})
export class PacientesService {
  private _loading$ = new BehaviorSubject<boolean>(true);
  private _search$ = new Subject<void>();
  private _pacientes$ = new BehaviorSubject<Paciente[]>([]);
  private _pac:Paciente[] ;
  private _paciente: Paciente;
  
  private url:string = "http://127.0.0.1:8000/";
  private _totals$ = new BehaviorSubject<number>(0);

  private _state: State = {
		page: 1,
		pageSize: 4,
		searchTerm: '',
		sortColumn: '',
		sortDirection: '',
	};

  constructor(private http:HttpClient, private pipe: DecimalPipe) {
    this._search$
			.pipe(
				tap(() => this._loading$.next(true)),
				debounceTime(200),
				switchMap(() => this._search()),
				delay(200),
				tap(() => this._loading$.next(false)),
			)
			.subscribe((result) => {
				this._pacientes$.next(result.pacientes);
				this._totals$.next(result.total);
			});

		this._search$.next();
  }

  get Paciente():Paciente{
	return this._paciente;
  }

  set Paciente(paciente:Paciente){
	this._paciente = paciente;
  }

  getOrigen():Observable<Origen[]>{
    let dir= this.url + "api/origen/";
    return this.http.get<Origen[]>(dir);
  }
  get total$() {
		return this._totals$.asObservable();
	}
   
  getNumPacientes():Observable<NumPred>{
	let dir = this.url + 'api/total-pacientes/';
	return this.http.get<NumPred>(dir);
  }

  getNinosNinasGrafico():Observable<NinosNinas>{
	let dir = this.url + '/api/total-ninos/';
	return this.http.get<NinosNinas>(dir);
  }

  getPacientes():Observable<Paciente[]>{
    let dir = this.url + "api/pacientes/";
    return this.http.get<Paciente[]>(dir);
  }

  getPacientesByUser(id:number | undefined):Observable<Paciente[]>{
	if (id === undefined) {
		return throwError('ID de usuario indefinido');
	}
    let dir = this.url + "api/pacientes_por_doctor/" + id;
    return this.http.get<Paciente[]>(dir);
  }

  getPaciente(id:number):Observable<Paciente>{
	let dir = this.url +"api/pacientes/" +id;
	return this.http.get<Paciente>(dir);
  }

  deletePaciente(id:number){
	let dir = this.url +"api/pacientes/" +id;
	return this.http.delete(dir);
  }
  
  updatePaciente(form:Paciente){
	let dir = this.url +"api/pacientes/"+form.id+"/";
	return this.http.patch(dir, form);
  }

 getAllPacientes(): Observable<Paciente[]> {
  let dir = this.url + "api/pacientes/";
  return this.http.get<Paciente[]>(dir).pipe(
    catchError((err) => {
      console.error("Error fetching pacientes:", err);
      return throwError("Error fetching pacientes"); // Devuelve un error observable
    })
  );
}

getTodoPacientes():Paciente[]{
	let resp:Paciente[] = []
	this.getAllPacientes().subscribe(res=> {
		resp = res;
	}, err => {
		console.log(err)
	})
	return resp;
}

  get loading$() {
		return this._loading$.asObservable();
	}
	get page() {
		return this._state.page;
	}
	get pageSize() {
		return this._state.pageSize;
	}
	get searchTerm() {
		return this._state.searchTerm;
	}

	set page(page: number) {
		this._set({ page });
	}
	set pageSize(pageSize: number) {
		this._set({ pageSize });
	}
	set searchTerm(searchTerm: string) {
		this._set({ searchTerm });
	}
	set sortColumn(sortColumn: SortColumn) {
		this._set({ sortColumn });
	}
	set sortDirection(sortDirection: SortDirection) {
		this._set({ sortDirection });
	}

	private _set(patch: Partial<State>) {
		Object.assign(this._state, patch);
		this._search$.next();
	}

  private _search(): Observable<SearchResult> {
		const { sortColumn, sortDirection, pageSize, page, searchTerm } = this._state;

		// 1. sort
		let pacientes = sort(this.getTodoPacientes(), sortColumn, sortDirection);

		// 2. filter
		pacientes = pacientes.filter((paciente) => matches(paciente, searchTerm, this.pipe));
		const total = pacientes.length;

		// 3. paginate
		pacientes = pacientes.slice((page - 1) * pageSize, (page - 1) * pageSize + pageSize);
		return of({ pacientes, total });
	}

}
