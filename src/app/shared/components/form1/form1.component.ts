import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SanckbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-form1',
  templateUrl: './form1.component.html',
  styleUrls: ['./form1.component.scss']
})
export class Form1Component implements OnInit {

  genderArr  = ['Male', 'Female' , 'Others'];
  defultGender = 'Male';
  courseArr = ['Java','Springboot','Angular','Python','C','Javascript','Html'];
  @ViewChild('studenRegistrationForm') studenRegistrationForm !: NgForm

  constructor(private _snackbar : SanckbarService) { }

  ngOnInit(): void {
  }

  onRegisterStudetn(){
    if(this.studenRegistrationForm.invalid){
      this.studenRegistrationForm.form.markAllAsTouched()
    }
    else{
      this._snackbar.openSnackBar(`Studen registered successfully..!`);
      this.studenRegistrationForm.form.reset();
    }

  }

}
