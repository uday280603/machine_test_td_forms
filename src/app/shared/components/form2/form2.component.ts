import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SanckbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-form2',
  templateUrl: './form2.component.html',
  styleUrls: ['./form2.component.scss'],
})
export class Form2Component implements OnInit {
  leaveArr = [
    'Sick Leave',
    'Personal Leave',
    'Half day Leave',
    'Holiday eave ',
  ];

  constructor(private _snackbar : SanckbarService) {}
  minimumDate: string = '';
  @ViewChild('empLeaveForm')empLeaveForm !:NgForm;

  ngOnInit(): void {
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + 1);

    this.minimumDate = nextDate.toISOString().split('T')[0];
  }

  onApplyForLeave(){
    if(this.empLeaveForm.form.valid){
      this._snackbar.openSnackBar(`Applied for leave..!`);
      this.empLeaveForm.form.reset()

    }
    else{
      this.empLeaveForm.form.markAllAsTouched()
    }

  }
}
