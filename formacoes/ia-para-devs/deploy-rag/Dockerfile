# Use the AWS base image for Python 3.12
FROM public.ecr.aws/lambda/python:3.12

# Install build-essential compiler and tools
RUN microdnf update -y && microdnf install -y gcc-c++ make

# COPY the requirements.txt file
COPY requirements.txt ${LAMBDA_TASK_ROOT}

# Install the libs in requirements.txt file
RUN pip install -r requirements.txt

# Copy PDF file
COPY 1758887557527-attachment.pdf ${LAMBDA_TASK_ROOT}/1758887557527-attachment.pdf

# COPY the function code
COPY naive-rag.py ${LAMBDA_TASK_ROOT}

# Set permission to make the file executable
RUN chmod +x naive-rag.py

# Set CMD to your handler
CMD ["naive-rag.lambda_handler"]