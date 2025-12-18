import {
  Component,
  OnInit,
  ViewChild,
} from '@angular/core';

import {
  NgForm,
  FormGroup,
  FormBuilder,
} from '@angular/forms';

@Component({
  selector: 'mui-gallery-form',
  templateUrl: './gallery-form.component.html',
  styleUrls: ['./gallery-form.component.sass'],
})
export class GalleryFormComponent implements OnInit {
  @ViewChild('form', { static: true }) form: NgForm;
  formDisabled = false;
  userForm: FormGroup;
  userFormDisabled = false;

  constructor(fb: FormBuilder) {
    this.userForm = fb.group({
      name: [{value: 'Admin', disabled: true}],
      email: ['hello@world'],
      age: [20],
      hobbies: [['code']],
      sex: ['male'],
      education: ['phd'],
      password: [''],
      colors: [['#000000', '#FF0000']],
    });
  }

  ngOnInit() {
    this.buildForm();
  }

  buildForm() {
    this.form.valueChanges
      .subscribe(data => this.onValueChanges(data));
  }

  onValueChanges(data) {
    console.log('form validate', this.form.valid);
  }

  toggleFormDisable() {
    this.formDisabled = !this.formDisabled;
  }

  toggleUserFormDisable() {
    this.userFormDisabled = !this.userFormDisabled;
    Object.keys(this.userForm.controls).forEach((controlName) => {
      const control = this.userForm.controls[controlName];
      if (this.userFormDisabled) {
        control.disable();
      } else {
        control.enable();
      }
    });
  }

}
