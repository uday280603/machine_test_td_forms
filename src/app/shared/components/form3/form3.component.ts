import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SanckbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-form3',
  templateUrl: './form3.component.html',
  styleUrls: ['./form3.component.scss'],
})
export class Form3Component implements OnInit {
  @ViewChild('jobApplicationForm') jobApplicationForm!: NgForm;
  skillsArray = [
    'Java',
    'Springboot',
    'Angular',
    'Python',
    'C',
    'Javascript',
    'Html',
  ];

    /* http://example.com/r */
  constructor(private _snackbar: SanckbarService) {}

  ngOnInit(): void {}

  onApplyForJob() {
    if (this.jobApplicationForm.invalid) {
      this.jobApplicationForm.form.markAllAsTouched();
    } else {
      this._snackbar.openSnackBar(`APPLIED FOR JOB SUCCESSFULLY..!`);
      this.jobApplicationForm.reset();
    }
  }
}
