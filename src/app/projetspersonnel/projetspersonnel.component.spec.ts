import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { ProjetspersonnelComponent } from './projetspersonnel.component';

describe('ProjetspersonnelComponent', () => {
  let component: ProjetspersonnelComponent;
  let fixture: ComponentFixture<ProjetspersonnelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjetspersonnelComponent, NoopAnimationsModule]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProjetspersonnelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('présente AliColis et ses deux liens publics', () => {
    const alicolis = component.projects.find(project => project.name === 'AliColis');
    expect(alicolis?.links?.map(link => link.url)).toContain('https://github.com/Guillaume-Lechevallier/AliColis-Suivi-AliExpress');
    expect(alicolis?.links?.map(link => link.url)).toContain('https://alicolis.lechevallier-guillaume.com/');
    expect(fixture.nativeElement.textContent).toContain('AliColis');
  });

  it('affiche CTFLink comme première réalisation visible', () => {
    expect(fixture.nativeElement.querySelector('.mat-mdc-tab-labels')?.textContent).toContain('CTFLink');
    expect(fixture.nativeElement.querySelector('.project-header h3')?.textContent).toContain('CTFLink');
    expect(component.projects.some(project => project.name === 'Quizzzzz')).toBeFalse();
  });
});
