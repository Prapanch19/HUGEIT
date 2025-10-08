from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from . import util  # Assuming util.py is in the same directory as views.py

@csrf_exempt
def classify_image(request):
    if request.method == 'POST':
        image_data = request.POST.get('image_data', '')

        if image_data:
            result = util.classify_image(image_data)
            response = JsonResponse(result)
            response['Access-Control-Allow-Origin'] = '*'
            return response

    # Handle GET requests or invalid POST requests
    return JsonResponse({'error': 'Invalid request method or missing image_data'}, status=400)