import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';

import { ContactezmoiComponent } from './contactezmoi.component';

describe('ContactezmoiComponent', () => {
  let component: ContactezmoiComponent;
  let fixture: ComponentFixture<ContactezmoiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactezmoiComponent, NoopAnimationsModule]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ContactezmoiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('affiche la confirmation d’envoi en vert', () => {
    component.value2 = 'test@example.com';
    component.value3 = 'Bonjour';
    component['http'] = { post: () => of({ response: 'Envoyé !' }) } as unknown as HttpClient;
    component.sendRequest();
    fixture.detectChanges();

    const status = fixture.nativeElement.querySelector('.contact-status') as HTMLElement;
    expect(status.textContent).toContain('Envoyé !');
    expect(status.classList.contains('contact-status--success')).toBeTrue();
    expect(getComputedStyle(status).color).toBe('rgb(23, 107, 86)');
  });
});
