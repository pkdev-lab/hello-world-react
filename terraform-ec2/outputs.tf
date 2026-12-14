output "ec2_instance_id" {
  description = "Created EC2 instance ID"
  value       = aws_instance.web.id
}

output "ec2_public_ip" {
  description = "Public IPv4 address"
  value       = aws_instance.web.public_ip
}

output "ec2_public_dns" {
  description = "Public DNS name"
  value       = aws_instance.web.public_dns
}

output "ssh_command" {
  description = "SSH connection command"
  value       = "ssh -i <your-key.pem> ubuntu@${aws_instance.web.public_ip}"
}