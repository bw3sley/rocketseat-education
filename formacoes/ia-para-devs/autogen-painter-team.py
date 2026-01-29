from autogenstudio import WorkflowManager

workflow_manager = WorkflowManager(workflow="painter-team-workflow")

task_query = "Paint me a picture of a sunset over the mountains."
workflow_manager.run(message=task_query)

# autogenstudio serve --workflow=workflow.json --port=5000