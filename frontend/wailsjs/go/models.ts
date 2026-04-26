export namespace ent {
	
	export class RegistrarEdges {
	    applicants?: Applicant[];
	
	    static createFrom(source: any = {}) {
	        return new RegistrarEdges(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.applicants = this.convertValues(source["applicants"], Applicant);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Registrar {
	    id?: number;
	    name?: string;
	    surname?: string;
	    is_lead?: boolean;
	    edges: RegistrarEdges;
	
	    static createFrom(source: any = {}) {
	        return new Registrar(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.surname = source["surname"];
	        this.is_lead = source["is_lead"];
	        this.edges = this.convertValues(source["edges"], RegistrarEdges);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class EnrollmentEdges {
	    applicant?: Applicant;
	    speciality?: Speciality;
	
	    static createFrom(source: any = {}) {
	        return new EnrollmentEdges(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.applicant = this.convertValues(source["applicant"], Applicant);
	        this.speciality = this.convertValues(source["speciality"], Speciality);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Enrollment {
	    id?: number;
	    type?: number;
	    applicant_id?: number;
	    speciality_id?: number;
	    edges: EnrollmentEdges;
	
	    static createFrom(source: any = {}) {
	        return new Enrollment(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.type = source["type"];
	        this.applicant_id = source["applicant_id"];
	        this.speciality_id = source["speciality_id"];
	        this.edges = this.convertValues(source["edges"], EnrollmentEdges);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class ApplicantChoiceEdges {
	    person?: Applicant;
	    speciality?: Speciality;
	
	    static createFrom(source: any = {}) {
	        return new ApplicantChoiceEdges(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.person = this.convertValues(source["person"], Applicant);
	        this.speciality = this.convertValues(source["speciality"], Speciality);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class ApplicantChoice {
	    id?: number;
	    person_id?: number;
	    spec_id?: number;
	    priority?: number;
	    edges: ApplicantChoiceEdges;
	
	    static createFrom(source: any = {}) {
	        return new ApplicantChoice(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.person_id = source["person_id"];
	        this.spec_id = source["spec_id"];
	        this.priority = source["priority"];
	        this.edges = this.convertValues(source["edges"], ApplicantChoiceEdges);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class SpecialityEdges {
	    subjects?: Subject[];
	    choices?: ApplicantChoice[];
	    enrollments?: Enrollment[];
	
	    static createFrom(source: any = {}) {
	        return new SpecialityEdges(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.subjects = this.convertValues(source["subjects"], Subject);
	        this.choices = this.convertValues(source["choices"], ApplicantChoice);
	        this.enrollments = this.convertValues(source["enrollments"], Enrollment);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Speciality {
	    id?: number;
	    faculty?: string;
	    budget_score?: number;
	    min_score?: number;
	    name?: string;
	    edges: SpecialityEdges;
	
	    static createFrom(source: any = {}) {
	        return new Speciality(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.faculty = source["faculty"];
	        this.budget_score = source["budget_score"];
	        this.min_score = source["min_score"];
	        this.name = source["name"];
	        this.edges = this.convertValues(source["edges"], SpecialityEdges);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class SubjectEdges {
	    exams?: Exam[];
	    specialities?: Speciality[];
	
	    static createFrom(source: any = {}) {
	        return new SubjectEdges(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.exams = this.convertValues(source["exams"], Exam);
	        this.specialities = this.convertValues(source["specialities"], Speciality);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Subject {
	    id?: number;
	    subject_type?: string;
	    name?: string;
	    edges: SubjectEdges;
	
	    static createFrom(source: any = {}) {
	        return new Subject(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.subject_type = source["subject_type"];
	        this.name = source["name"];
	        this.edges = this.convertValues(source["edges"], SubjectEdges);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class ExamEdges {
	    applicant?: Applicant;
	    subject?: Subject;
	
	    static createFrom(source: any = {}) {
	        return new ExamEdges(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.applicant = this.convertValues(source["applicant"], Applicant);
	        this.subject = this.convertValues(source["subject"], Subject);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Exam {
	    id?: number;
	    subject_id?: number;
	    person_id?: number;
	    ege?: string;
	    score?: number;
	    edges: ExamEdges;
	
	    static createFrom(source: any = {}) {
	        return new Exam(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.subject_id = source["subject_id"];
	        this.person_id = source["person_id"];
	        this.ege = source["ege"];
	        this.score = source["score"];
	        this.edges = this.convertValues(source["edges"], ExamEdges);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class ContractEdges {
	    applicant?: Applicant;
	
	    static createFrom(source: any = {}) {
	        return new ContractEdges(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.applicant = this.convertValues(source["applicant"], Applicant);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Contract {
	    id?: number;
	    person_id?: number;
	    contract_about?: string;
	    cont_address?: string;
	    cont_phone?: string;
	    payment?: boolean;
	    edges: ContractEdges;
	
	    static createFrom(source: any = {}) {
	        return new Contract(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.person_id = source["person_id"];
	        this.contract_about = source["contract_about"];
	        this.cont_address = source["cont_address"];
	        this.cont_phone = source["cont_phone"];
	        this.payment = source["payment"];
	        this.edges = this.convertValues(source["edges"], ContractEdges);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RegionEdges {
	    applicants?: Applicant[];
	
	    static createFrom(source: any = {}) {
	        return new RegionEdges(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.applicants = this.convertValues(source["applicants"], Applicant);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Region {
	    id?: number;
	    region_name?: string;
	    country?: string;
	    edges: RegionEdges;
	
	    static createFrom(source: any = {}) {
	        return new Region(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.region_name = source["region_name"];
	        this.country = source["country"];
	        this.edges = this.convertValues(source["edges"], RegionEdges);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class ApplicantEdges {
	    region?: Region;
	    contract?: Contract;
	    exams?: Exam[];
	    choices?: ApplicantChoice[];
	    enrollments?: Enrollment[];
	    registrar?: Registrar;
	
	    static createFrom(source: any = {}) {
	        return new ApplicantEdges(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.region = this.convertValues(source["region"], Region);
	        this.contract = this.convertValues(source["contract"], Contract);
	        this.exams = this.convertValues(source["exams"], Exam);
	        this.choices = this.convertValues(source["choices"], ApplicantChoice);
	        this.enrollments = this.convertValues(source["enrollments"], Enrollment);
	        this.registrar = this.convertValues(source["registrar"], Registrar);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Applicant {
	    id?: number;
	    name?: string;
	    // Go type: time
	    date?: any;
	    picture?: string;
	    address?: string;
	    phone?: string;
	    // Go type: time
	    birth?: any;
	    school?: string;
	    money?: boolean;
	    passport?: string;
	    // Go type: time
	    passport_date?: any;
	    attestat?: string;
	    middle?: number;
	    talk?: boolean;
	    result?: number;
	    yes_id?: number;
	    type?: number;
	    region_id?: number;
	    registrar_id?: number;
	    edges: ApplicantEdges;
	
	    static createFrom(source: any = {}) {
	        return new Applicant(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.date = this.convertValues(source["date"], null);
	        this.picture = source["picture"];
	        this.address = source["address"];
	        this.phone = source["phone"];
	        this.birth = this.convertValues(source["birth"], null);
	        this.school = source["school"];
	        this.money = source["money"];
	        this.passport = source["passport"];
	        this.passport_date = this.convertValues(source["passport_date"], null);
	        this.attestat = source["attestat"];
	        this.middle = source["middle"];
	        this.talk = source["talk"];
	        this.result = source["result"];
	        this.yes_id = source["yes_id"];
	        this.type = source["type"];
	        this.region_id = source["region_id"];
	        this.registrar_id = source["registrar_id"];
	        this.edges = this.convertValues(source["edges"], ApplicantEdges);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	

}

export namespace main {
	
	export class AnalyticsExportRequest {
	    headers: string[];
	    values: string[][];
	
	    static createFrom(source: any = {}) {
	        return new AnalyticsExportRequest(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.headers = source["headers"];
	        this.values = source["values"];
	    }
	}
	export class ApplicantBySpeciality {
	    speciality_name: string;
	    faculty: string;
	    applicant_count: number;
	
	    static createFrom(source: any = {}) {
	        return new ApplicantBySpeciality(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.speciality_name = source["speciality_name"];
	        this.faculty = source["faculty"];
	        this.applicant_count = source["applicant_count"];
	    }
	}
	export class ApplicantScoreInfo {
	    minScore: number;
	    totalScore: number;
	
	    static createFrom(source: any = {}) {
	        return new ApplicantScoreInfo(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.minScore = source["minScore"];
	        this.totalScore = source["totalScore"];
	    }
	}
	export class ApplicantsResponse {
	    applicants: ent.Applicant[];
	    total: number;
	
	    static createFrom(source: any = {}) {
	        return new ApplicantsResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.applicants = this.convertValues(source["applicants"], ent.Applicant);
	        this.total = source["total"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class ContractRequest {
	    companyName: string;
	    address: string;
	    phone: string;
	    payment: boolean;
	
	    static createFrom(source: any = {}) {
	        return new ContractRequest(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.companyName = source["companyName"];
	        this.address = source["address"];
	        this.phone = source["phone"];
	        this.payment = source["payment"];
	    }
	}
	export class SpecialityChoice {
	    speciality: string;
	    priority: number;
	
	    static createFrom(source: any = {}) {
	        return new SpecialityChoice(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.speciality = source["speciality"];
	        this.priority = source["priority"];
	    }
	}
	export class CreateApplicantRequest {
	    name: string;
	    birth: string;
	    address: string;
	    phone: string;
	    passport: string;
	    school: string;
	    attestat: string;
	    middle: string;
	    specialities: SpecialityChoice[];
	    money: boolean;
	    employee: number;
	    region: string;
	    contract?: ContractRequest;
	
	    static createFrom(source: any = {}) {
	        return new CreateApplicantRequest(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.name = source["name"];
	        this.birth = source["birth"];
	        this.address = source["address"];
	        this.phone = source["phone"];
	        this.passport = source["passport"];
	        this.school = source["school"];
	        this.attestat = source["attestat"];
	        this.middle = source["middle"];
	        this.specialities = this.convertValues(source["specialities"], SpecialityChoice);
	        this.money = source["money"];
	        this.employee = source["employee"];
	        this.region = source["region"];
	        this.contract = this.convertValues(source["contract"], ContractRequest);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class CreateEnrollmentRequest {
	    personId: number;
	    speciality: string;
	    enrollmentType: number;
	
	    static createFrom(source: any = {}) {
	        return new CreateEnrollmentRequest(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.personId = source["personId"];
	        this.speciality = source["speciality"];
	        this.enrollmentType = source["enrollmentType"];
	    }
	}
	export class EnrolledApplicant {
	    personId: number;
	    name: string;
	    speciality: string;
	    type: number;
	
	    static createFrom(source: any = {}) {
	        return new EnrolledApplicant(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.personId = source["personId"];
	        this.name = source["name"];
	        this.speciality = source["speciality"];
	        this.type = source["type"];
	    }
	}
	export class EnrolledMiddleScore {
	    speciality_name: string;
	    middle_score: number;
	
	    static createFrom(source: any = {}) {
	        return new EnrolledMiddleScore(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.speciality_name = source["speciality_name"];
	        this.middle_score = source["middle_score"];
	    }
	}
	export class EnrollmentsResponse {
	    enrollments: EnrolledApplicant[];
	
	    static createFrom(source: any = {}) {
	        return new EnrollmentsResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.enrollments = this.convertValues(source["enrollments"], EnrolledApplicant);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class PaidEnrolledApplicants {
	    speciality_name: string;
	    applicant_count: number;
	
	    static createFrom(source: any = {}) {
	        return new PaidEnrolledApplicants(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.speciality_name = source["speciality_name"];
	        this.applicant_count = source["applicant_count"];
	    }
	}
	export class RegionsResponse {
	    regions: string[];
	
	    static createFrom(source: any = {}) {
	        return new RegionsResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.regions = source["regions"];
	    }
	}
	export class RegistrarInfo {
	    id: number;
	    name: string;
	
	    static createFrom(source: any = {}) {
	        return new RegistrarInfo(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	    }
	}
	export class RegistrarsResponse {
	    registrars: RegistrarInfo[];
	
	    static createFrom(source: any = {}) {
	        return new RegistrarsResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.registrars = this.convertValues(source["registrars"], RegistrarInfo);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class SetExamRequest {
	    personId: number;
	    subjectId: number;
	    score: number;
	    egeNumber: string;
	
	    static createFrom(source: any = {}) {
	        return new SetExamRequest(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.personId = source["personId"];
	        this.subjectId = source["subjectId"];
	        this.score = source["score"];
	        this.egeNumber = source["egeNumber"];
	    }
	}
	export class SpecialitiesResponse {
	    specialities: string[];
	
	    static createFrom(source: any = {}) {
	        return new SpecialitiesResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.specialities = source["specialities"];
	    }
	}
	
	export class SpecialityWithMinScore {
	    name: string;
	    minScore: number;
	
	    static createFrom(source: any = {}) {
	        return new SpecialityWithMinScore(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.name = source["name"];
	        this.minScore = source["minScore"];
	    }
	}
	export class SubjectInfoShort {
	    id: number;
	    name: string;
	
	    static createFrom(source: any = {}) {
	        return new SubjectInfoShort(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	    }
	}
	export class SubjectsResponse {
	    subjects: string[];
	    subjectsData: SubjectInfoShort[];
	
	    static createFrom(source: any = {}) {
	        return new SubjectsResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.subjects = source["subjects"];
	        this.subjectsData = this.convertValues(source["subjectsData"], SubjectInfoShort);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class UpdateApplicantRequest {
	    id: number;
	    name: string;
	    birth: string;
	    address: string;
	    phone: string;
	    passport: string;
	    school: string;
	    attestat: string;
	    middle: string;
	    specialities: SpecialityChoice[];
	    money: boolean;
	    employee: number;
	    region: string;
	    contract?: ContractRequest;
	
	    static createFrom(source: any = {}) {
	        return new UpdateApplicantRequest(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.birth = source["birth"];
	        this.address = source["address"];
	        this.phone = source["phone"];
	        this.passport = source["passport"];
	        this.school = source["school"];
	        this.attestat = source["attestat"];
	        this.middle = source["middle"];
	        this.specialities = this.convertValues(source["specialities"], SpecialityChoice);
	        this.money = source["money"];
	        this.employee = source["employee"];
	        this.region = source["region"];
	        this.contract = this.convertValues(source["contract"], ContractRequest);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

}

