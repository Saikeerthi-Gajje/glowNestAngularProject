import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserViewProducts } from './user-view-products';

describe('UserViewProducts', () => {
  let component: UserViewProducts;
  let fixture: ComponentFixture<UserViewProducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserViewProducts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserViewProducts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
