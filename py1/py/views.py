from django.shortcuts import render,get_object_or_404,redirect
from .models import Imodel
# Create your views here.
def upload(req):
    if 'upload' in req.POST:
        im=req.FILES.get('imgsrc')
        ii=Imodel(i=im)
        ii.save()
    data=Imodel.objects.filter()
    return render(req,'py1.html',{'data':data})

def edit(req,iid):
    img=get_object_or_404(Imodel,pk=iid)
    if req.method=='POST':
        img.i=req.FILES.get('imgsrc')
        img.save()
        return redirect('h')
    data=Imodel.objects.filter()
    return render(req,'py1.html',{'data':data,'iid':iid})
def deletei(req,iid):
    img=get_object_or_404(Imodel,pk=iid)
    img.delete()
    return redirect('h')