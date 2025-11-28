import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-enrollment-list',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './enrollment-list.component.html',
    styleUrls: ['./enrollment-list.component.css']
})
export class EnrollmentListComponent implements OnInit {
    programs: any[] = [];
    participants: any[] = [];
    enrollForm: FormGroup;
    message = '';
    messageType = '';
    openProgramId: string | null = null;

    constructor(private http: HttpClient, private fb: FormBuilder) {
        this.enrollForm = this.fb.group({
            programId: ['', Validators.required],
            participantId: ['', Validators.required]
        });
    }

    ngOnInit() {
        this.loadPrograms();
        this.loadParticipants();
    }

    loadPrograms() {
        this.http.get<any[]>('http://localhost:5000/api/programs').subscribe(data => {
            console.log('Programs data:', data);
            this.programs = data;
        });
    }

    loadParticipants() {
        this.http.get<any[]>('http://localhost:5000/api/users/participants').subscribe(data => {
            this.participants = data;
        });
    }

    onSubmit() {
        if (this.enrollForm.valid) {
            const { programId, participantId } = this.enrollForm.value;

            this.http.post(`http://localhost:5000/api/programs/${programId}/enroll`, { participantId })
                .subscribe({
                    next: (res: any) => {
                        this.message = res.message;
                        this.messageType = 'success';
                        this.enrollForm.reset();
                        this.loadPrograms(); // Reload to update counts
                    },
                    error: (err) => {
                        this.message = err.error.message || 'Enrollment failed';
                        this.messageType = 'error';
                    }
                });
        }
    }

    toggleAccordion(id: string) {
        if (this.openProgramId === id) {
            this.openProgramId = null;
        } else {
            this.openProgramId = id;
        }
    }
}
