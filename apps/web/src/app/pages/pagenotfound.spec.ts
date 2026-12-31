import { ComponentFixture, TestBed } from "@angular/core/testing"
import { PageNotFoundPage } from "./pagenotfound"

describe("PageNotFound", () => {
    let component: PageNotFoundPage
    let fixture:ComponentFixture<PageNotFoundPage>

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports:[PageNotFoundPage]
        }).compileComponents();

        fixture=TestBed.createComponent(PageNotFoundPage);
        component=fixture.componentInstance;

        fixture.detectChanges();
    })

    it("should create", () => {
        expect(component).toBeTruthy()
    })
})