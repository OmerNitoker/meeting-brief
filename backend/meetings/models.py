from pydantic import BaseModel


class MeetingListItem(BaseModel):
    id: str
    title: str
    status: str
    original_filename: str
    created_at: str
    completed_at: str | None = None


class ParticipantModel(BaseModel):
    name: str
    role: str | None = None


class DecisionModel(BaseModel):
    decision: str
    context: str | None = None


class ActionItemModel(BaseModel):
    task: str
    assignee: str | None = None
    deadline: str | None = None


class AnalysisModel(BaseModel):
    summary: str
    participants: list[ParticipantModel] = []
    decisions: list[DecisionModel] = []
    action_items: list[ActionItemModel] = []
    key_topics: list[str] = []
    language: str = "en"


class MeetingResponse(BaseModel):
    id: str
    title: str
    original_filename: str
    file_size_bytes: int
    status: str
    error_message: str | None = None
    transcript: str | None = None
    analysis: AnalysisModel | None = None
    created_at: str
    completed_at: str | None = None


class MeetingUploadResponse(BaseModel):
    id: str
    title: str
    status: str
    created_at: str
