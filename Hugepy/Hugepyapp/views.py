'''from django.shortcuts import render,get_object_or_404,redirect
from .models import School,Student
# Create your views here.

def school(req):
    if 'addschool' in req.POST:
        return redirect('cs')
    else:
        data=School.objects.all()
        return render(req,'schools.html',{'data':data})
       
def studet(req,sclid):
    if 'addstudent' in req.POST:
        return redirect('cst')
    else:
        scl=get_object_or_404(School,pk=sclid)
        studs=Student.objects.filter(school=scl)
        return render(req,'students.html',{'data':studs,'s':scl})
    
def cresch(req):
    if (req.method=='POST'):
        na=req.POST.get('name')
        no=req.POST.get('num')
        ob=School()
        ob.name=na
        ob.mobileno=no
        ob.save()
        redirect('school')
    return render(req,'createschool.html')

def crestu(req,sclid):
    if (req.method=='POST'):
        na=req.POST.get('stdname')
        no=req.POST.get('stdnum')
        sc=get_object_or_404(School,pk=sclid)
        ob=Student()
        ob.stdname=na
        ob.stdno=no
        ob.school=sc
        ob.save()
        redirect('studet',sclid=sclid)
    return render(req,'createstudent.html',{'sclid':sclid})
    
'''
from django.shortcuts import render, get_object_or_404, redirect
from .models import School, Student

def school(req):
    if 'addschool' in req.POST:
        return redirect('cs')
    else:
        data = School.objects.all()
        details=Student.objects.all()
        return render(req, 'schools.html', {'data': data,'details':details})
    
def cresch(req):
    if req.method == 'POST':
        na = req.POST.get('name')
        no = req.POST.get('num')
        ob = School(name=na, mobileno=no)
        ob.save()
        return redirect('school')  # Redirect to school list after creating school
    return render(req, 'createschool.html')

def crestu(req, sclid):
    if req.method == 'POST':
        na = req.POST.get('stdname')
        no = req.POST.get('stdnum')
        sc = get_object_or_404(School, pk=sclid)
        
        ob = Student(stdname=na, stdno=no, school=sc)
        ob.save()
        
        return redirect('school')  # Redirect to school detail after creating student
    return render(req, 'createstudent.html', {'sclid': sclid})